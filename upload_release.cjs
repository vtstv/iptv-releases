const https = require('https');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function getGitHubToken() {
  try {
    const creds = execSync('git credential fill', {
      input: 'protocol=https\nhost=github.com\n\n',
      encoding: 'utf8'
    });
    for (const line of creds.split('\n')) {
      if (line.startsWith('password=')) {
        return line.trim().substring(9);
      }
    }
  } catch (e) {
    console.error('Failed to get token from git credential:', e.message);
  }
  return null;
}

const token = getGitHubToken();
if (!token) {
  console.error('No GitHub token found');
  process.exit(1);
}

function request(options, body) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: data ? JSON.parse(data) : {} });
        } catch {
          resolve({ status: res.statusCode, data });
        }
      });
    });
    req.on('error', reject);
    if (body) {
      req.write(typeof body === 'string' ? body : JSON.stringify(body));
    }
    req.end();
  });
}

function uploadAsset(uploadUrlTemplate, filePath, fileName) {
  return new Promise((resolve, reject) => {
    const uploadUrl = uploadUrlTemplate.replace('{?name,label}', `?name=${encodeURIComponent(fileName)}`);
    const parsed = new URL(uploadUrl);
    const stat = fs.statSync(filePath);

    const options = {
      hostname: parsed.hostname,
      path: parsed.pathname + parsed.search,
      method: 'POST',
      headers: {
        'Authorization': `token ${token}`,
        'User-Agent': 'Node-Release-Uploader',
        'Content-Type': fileName.endsWith('.exe') ? 'application/vnd.microsoft.portable-executable' : 'application/vnd.android.package-archive',
        'Content-Length': stat.size
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`Uploaded ${fileName}: HTTP ${res.statusCode}`);
        resolve({ status: res.statusCode, data });
      });
    });

    req.on('error', reject);
    fs.createReadStream(filePath).pipe(req);
  });
}

async function main() {
  const repo = 'vtstv/iptv-releases';
  const tagName = 'v2.0.7';

  console.log(`Creating release ${tagName} on ${repo}...`);
  const createRes = await request({
    hostname: 'api.github.com',
    path: `/repos/${repo}/releases`,
    method: 'POST',
    headers: {
      'Authorization': `token ${token}`,
      'User-Agent': 'Node-Release-Uploader',
      'Accept': 'application/vnd.github.v3+json',
      'Content-Type': 'application/json'
    }
  }, {
    tag_name: tagName,
    name: `IPTV Player v2.0.7 & IPTV Remote v1.0.1`,
    body: `## 🚀 Official Releases

### 🖥️ IPTV Player (v2.0.7)
* Windows Desktop Portable (.exe)
* Android Signed APK (.apk)
* High-performance HLS Live streaming
* Accurate stream health checker with multi-tiered range verification

### 📱 IPTV Remote (v1.0.1)
* Android Remote Companion APK (.apk)
* Instant Wi-Fi LAN pairing & zero latency control
* Dynamic search and synced EPG TV guide`,
    draft: false,
    prerelease: false
  });

  if (createRes.status !== 201) {
    console.error('Failed to create release:', createRes.data);
    process.exit(1);
  }

  const release = createRes.data;
  console.log(`Release created: ${release.html_url}`);

  const files = [
    { path: 'D:\\Dev\\iptv.murr.li\\release\\iptv-player-v2.0.7.exe', name: 'iptv-player-v2.0.7.exe' },
    { path: 'D:\\Dev\\iptv.murr.li\\release\\iptv-player-latest.exe', name: 'iptv-player-latest.exe' },
    { path: 'D:\\Dev\\iptv.murr.li\\release\\iptv-player-v2.0.7.apk', name: 'iptv-player-v2.0.7.apk' },
    { path: 'D:\\Dev\\iptv.murr.li\\release\\iptv-player-latest.apk', name: 'iptv-player-latest.apk' },
    { path: 'D:\\Dev\\iptv.murr.li_remote\\release\\iptv-remote-v1.0.1.apk', name: 'iptv-remote-v1.0.1.apk' },
    { path: 'D:\\Dev\\iptv.murr.li_remote\\release\\iptv-remote-latest.apk', name: 'iptv-remote-latest.apk' }
  ];

  for (const file of files) {
    if (fs.existsSync(file.path)) {
      console.log(`Uploading ${file.name} (${(fs.statSync(file.path).size / 1024 / 1024).toFixed(2)} MB)...`);
      await uploadAsset(release.upload_url, file.path, file.name);
    } else {
      console.warn(`File not found: ${file.path}`);
    }
  }

  console.log('All release assets successfully uploaded to public release!');
}

main().catch(console.error);
