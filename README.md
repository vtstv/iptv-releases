# IPTV Player & Remote Releases

Official public release repository for **IPTV Player Native (Rust)**, **IPTV Web Player**, and **IPTV Remote**.

- **Showcase & Details:** [apps.murr.li/iptv-web-player](https://apps.murr.li/iptv-web-player)
- **Web Player (Browser):** [iptv.murr.li](https://iptv.murr.li/)
- **Developer:** [Murr (@vtstv)](https://github.com/vtstv)

---

## IPTV Player Native (Recommended: Rust + GPUI + libmpv)

Fast, lightweight native desktop IPTV client written in **Rust** with **GPUI** and hardware-accelerated **libmpv** playback (zero Electron, Chromium, or WebView overhead, ~11-24 MB package footprint).

<p align="center">
  <img src="screenshots/player_native.jpg" alt="IPTV Player Native (Rust) Desktop Interface" width="100%">
</p>

### Latest Native Downloads (`native-latest`)

> Always points to the newest stable `native-v*` release. Browse versioned release notes on the [releases page](https://github.com/vtstv/iptv-releases/releases) and verify files with [`SHA256SUMS.txt`](https://github.com/vtstv/iptv-releases/releases/download/native-latest/SHA256SUMS.txt).

| Platform | Target | Package | Permanent Download |
| :--- | :--- | :--- | :--- |
| **Windows** | `x64` (Portable) | `.zip` | [`iptv-native-latest-win64.zip`](https://github.com/vtstv/iptv-releases/releases/download/native-latest/iptv-native-latest-win64.zip) |
| **Windows** | `x64` (Updater / Binary) | `.exe` | [`iptv-native-latest-win64.exe`](https://github.com/vtstv/iptv-releases/releases/download/native-latest/iptv-native-latest-win64.exe) |
| **Linux** | Ubuntu 24.04+ / Debian 13+ (`x86_64`) | `.tar.gz` | [`iptv-native-latest-linux-x86_64.tar.gz`](https://github.com/vtstv/iptv-releases/releases/download/native-latest/iptv-native-latest-linux-x86_64.tar.gz) |
| **Linux** | Ubuntu 24.04+ / Debian 13+ / ARM64 (`aarch64`) | `.tar.gz` | [`iptv-native-latest-linux-arm64.tar.gz`](https://github.com/vtstv/iptv-releases/releases/download/native-latest/iptv-native-latest-linux-arm64.tar.gz) |
| **Linux** | Arch Linux / CachyOS (`x86_64`) | `.tar.gz` | [`iptv-native-latest-linux-arch-x86_64.tar.gz`](https://github.com/vtstv/iptv-releases/releases/download/native-latest/iptv-native-latest-linux-arch-x86_64.tar.gz) |

#### Native Highlights

- **Native Playback:** Built in Rust with GPUI and `libmpv` (`d3d11va` / Vulkan / `gpu-next`, automatic `x11` fallback on systems without DRI3/GPU), automatic HTTP/HLS reconnects, stall watchdog, and PNG frame capture.
- **Playlists & Catalogs:** M3U/M3U8 files, HTTP(S) playlists, Xtream Codes, and integrated **IPTV.org** catalog (filter by country, language, or category with offline snapshot fallback).
- **TV Guide & Multi-View:** XMLTV / XML.GZ programme guide with catch-up replay, configurable EPG time zones, scheduled **Night pause**, 2x2 / 3x3 **Multi-View**, and borderless always-on-top **Mini Player**.
- **Built-in Stream Scanner & Organizers:** Multi-worker stream health scanner, group manager, channel editor, favorites, watch history, RU/EN/DE localization, and light/dark/system themes.
- **Casting & Phone Remote:** LAN casting (DLNA / Google Cast) and **IPTV Remote** QR pairing over local Wi-Fi, plus SHA-256-verified self-updates (Windows `.exe`; portable Linux `.tar.gz` support arrives in the next release).

#### Quick Start

- **Windows:** Extract `iptv-native-latest-win64.zip` into a writable folder (keep `libmpv-2.dll` next to `iptv-native.exe`) and launch `iptv-native.exe`.
- **Linux (`x86_64` / `arm64` / Arch):** Install runtime packages (`libmpv2` / `mpv`, `libx11`, `libxcb`, `libxkbcommon`, `libssl3` / `openssl`, `zenity`, `vulkan-icd-loader`), extract the `.tar.gz`, and run `./iptv-native`.

---

## Web Player, Android TV & IPTV Remote (`v2.2.0` / `v1.2.6`)

Prefer zero installation or watching on TV/Android? The **Web Player** runs directly in any modern browser at **[iptv.murr.li](https://iptv.murr.li/)**, while **IPTV Remote** turns your Android phone into a Wi-Fi remote control.

| Application | Platform | Format | Direct Download |
| :--- | :--- | :--- | :--- |
| **IPTV Web Player** | Browser | Web App | [Open `iptv.murr.li`](https://iptv.murr.li/) |
| **IPTV Remote** | Android 7.0+ | `.apk` (Signed) | [`iptv-remote-latest.apk`](https://github.com/vtstv/iptv-releases/releases/latest/download/iptv-remote-latest.apk) |
| **IPTV Player (Android)** | Android 7.0+ / Android TV | `.apk` (Signed) | [`iptv-player-latest.apk`](https://github.com/vtstv/iptv-releases/releases/latest/download/iptv-player-latest.apk) |

<details>
<summary>Legacy Electron Desktop Packages (v2.2.0) & Interface Screenshots</summary>

For users specifically looking for the older Electron-based `v2.2.0` builds:

| Platform | Format | Direct Download |
| :--- | :--- | :--- |
| Windows x64 | `.exe` (Portable) | [`iptv-player-latest.exe`](https://github.com/vtstv/iptv-releases/releases/latest/download/iptv-player-latest.exe) |
| Linux (Universal) | `.AppImage` | [`iptv-player-latest.AppImage`](https://github.com/vtstv/iptv-releases/releases/latest/download/iptv-player-latest.AppImage) |
| Linux (Ubuntu / Debian) | `.deb` | [`iptv-player-latest.deb`](https://github.com/vtstv/iptv-releases/releases/latest/download/iptv-player-latest.deb) |
| Linux (Arch / CachyOS) | `.pacman` | [`iptv-player-latest.pacman`](https://github.com/vtstv/iptv-releases/releases/latest/download/iptv-player-latest.pacman) |
| Linux (Portable) | `.tar.gz` | [`iptv-player-latest.tar.gz`](https://github.com/vtstv/iptv-releases/releases/latest/download/iptv-player-latest.tar.gz) |

### IPTV Player (Web / Legacy Desktop)

<p align="center">
  <img src="screenshots/player_desktop.png" alt="IPTV Web & Legacy Desktop Interface" width="100%">
</p>

### IPTV Remote (Android Companion)

*Direct LAN control, trackpad & D-Pad navigation, tactile haptics, and synchronized Now Playing EPG card.*

<p align="center">
  <img src="screenshots/remote_android.png" alt="IPTV Remote Android Companion" width="380">
</p>

</details>

---

## Auto-Update Compatibility

- **IPTV Player Native (Rust):** Self-updater queries non-draft, non-prerelease `native-v*` releases with SHA-256 verification.
- **IPTV Web / Android / Legacy Clients:** Continue tracking [`releases/latest`](https://github.com/vtstv/iptv-releases/releases/latest) (`v2.2.0` / `v1.2.6`) untouched.
