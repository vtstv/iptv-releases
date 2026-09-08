# 📺 IPTV Player & Remote Releases

Official public release repository for **IPTV Web Player** & **IPTV Remote**.

🌐 **Web Player**: [https://iptv.murr.li/](https://iptv.murr.li/)  
👨‍💻 **Developer**: [Murr (@vtstv)](https://github.com/vtstv)

---

## 🚀 Downloads & Latest Versions

| Application | Platform | Format | Direct Download |
| :--- | :--- | :--- | :--- |
| **IPTV Player Desktop** | Windows x64 | `.exe` (Portable) | [📥 Download `iptv-player-latest.exe`](https://github.com/vtstv/iptv-releases/releases/latest/download/iptv-player-latest.exe) |
| **IPTV Player Linux (CachyOS / Universal)** | Linux x64 | `.AppImage` (Portable) | [📥 Download `iptv-player-latest.AppImage`](https://github.com/vtstv/iptv-releases/releases/latest/download/iptv-player-latest.AppImage) |
| **IPTV Player Linux (Ubuntu / Debian)** | Linux x64 | `.deb` (Installer) | [📥 Download `iptv-player-latest.deb`](https://github.com/vtstv/iptv-releases/releases/latest/download/iptv-player-latest.deb) |
| **IPTV Player Linux (CachyOS / Arch)** | Linux x64 | `.pacman` (Package) | [📥 Download `iptv-player-latest.pacman`](https://github.com/vtstv/iptv-releases/releases/latest/download/iptv-player-latest.pacman) |
| **IPTV Player Linux (Portable Tarball)** | Linux x64 | `.tar.gz` (Archive) | [📥 Download `iptv-player-latest.tar.gz`](https://github.com/vtstv/iptv-releases/releases/latest/download/iptv-player-latest.tar.gz) |
| **IPTV Player Android** | Android 7.0+ | `.apk` (Signed) | [📥 Download `iptv-player-latest.apk`](https://github.com/vtstv/iptv-releases/releases/latest/download/iptv-player-latest.apk) |
| **IPTV Remote Android** | Android 7.0+ | `.apk` (Signed) | [📥 Download `iptv-remote-latest.apk`](https://github.com/vtstv/iptv-releases/releases/latest/download/iptv-remote-latest.apk) |

---

## 📸 Screenshots

### 🖥️ IPTV Player (Web & Desktop)
*Obsidian glassmorphism interface, integrated live EPG TV guide, channel manager, and high-performance video engine.*

<p align="center">
  <img src="screenshots/player_desktop.png" alt="IPTV Player Desktop & Web Interface" width="100%">
</p>

### 📱 IPTV Remote (Android Companion)
*Direct LAN control, smooth trackpad & D-Pad navigation, tactile haptics, and synchronized Now Playing EPG card.*

<p align="center">
  <img src="screenshots/remote_android.png" alt="IPTV Remote Android Companion" width="380">
</p>

---

## ✨ Features Overview

### 🖥️ IPTV Player (Web / Windows Desktop / Android)
* **High-Performance HLS Core**: Low-latency HLS/M3U8 streaming engine with adaptive bitrate (ABR) and hardware acceleration.
* **Smart EPG Guide**: Full-screen XMLTV timeline schedule with live progress and "Now Playing" cards.
* **Multi-View Grid**: Watch up to 9 live streams simultaneously in 2x2 or 3x3 layout.
* **Detailed Diagnostic Logging**: Full session telemetry recording (channel switches, buffer stalls, stream parameters, and errors) on Desktop and Mobile for seamless troubleshooting.
* **On-Screen Display (OSD) HUD**: Floating visual banner for channel switches (number, logo, title, live EPG), volume adjustment slider, and mute status with configurable positions, styles, and durations.
* **Smart TV & Chromecast Casting**: Zero-configuration LAN discovery (SSDP / mDNS / UPnP) for Samsung Tizen, LG webOS, Sony Bravia, Fire TV, and Google Cast.
* **Multi-Playlist Manager**: Fast M3U/M3U8 parser with group management, stream health verification, and favorites.

### 📱 IPTV Remote (Android Companion)
* **Zero-Latency LAN Control**: Direct WebSocket & MQTT peer-to-peer control without external servers.
* **Desktop PC Power Control**: Direct power button to suspend (Sleep) or shut down the host desktop PC remotely.
* **Fast Pairing**: 1-second pairing via 6-digit PIN code or QR code.
* **Tactile Navigation**: Smooth D-Pad and Trackpad with haptic feedback.
* **Synced EPG & Smart Search**: Real-time channel list, favorites toggle (❤️), and live keyboard input sent directly to TV.

---

## 🔄 Auto-Update Support
All client applications automatically check this repository for latest releases and security patches.
