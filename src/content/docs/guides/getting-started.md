---
title: Installation & Quick Start
description: Install waydeck via prebuilt Linux packages or build from source, and start the systemd user service.
---

## 1. Install Prebuilt Packages

Download the latest release assets from [GitHub Releases](https://github.com/waydeck-dev/waydeck/releases):

- **Arch Linux**:
  ```bash
  sudo pacman -U ./waydeck-*.pkg.tar.zst
  ```
- **Debian / Ubuntu**:
  ```bash
  sudo apt install ./waydeck_*_amd64.deb
  ```
- **Fedora / RHEL**:
  ```bash
  sudo dnf install ./waydeck-*.x86_64.rpm
  ```
- **Portable Tarball**: Extract `waydeck-*-x86_64-linux.tar.gz` and install `waydeck-server`, `waydeck-probe`, and `systemd/waydeck.service`.

:::tip[Recommended Optional Packages]
Install `xorg-xwayland` (for X11 games and launchers), `bubblewrap` (for physical host gamepad isolation), `librsvg` (for box-art generation), and `avahi` (for `_nvstream._tcp` mDNS LAN discovery).
:::

## 2. Build from Source

Requires Rust toolchain, `clang`, `pkg-config`, `shaderc` (`glslc`), `nodejs`/`npm`, and development headers for FFmpeg (`libavcodec`, `libavutil`), `libva`, `libdrm`, `libpipewire-0.3`, `opus`, and `openssl`.

```bash
git clone https://github.com/waydeck-dev/waydeck.git
cd waydeck

# 1. Build the embedded Vue 3 WebUI first
cd webui && npm install --no-audit --no-fund && npm run build && cd ..

# 2. Build waydeck-server and waydeck-probe
cargo build --release --bin waydeck-server --bin waydeck-probe
```

## 3. Probe Hardware & Start the Service

Verify GPU encode extensions, DRM render nodes, and `/dev/uinput` permissions:

```bash
waydeck-server probe-gpu
```

Run via `systemd --user` (recommended):

```bash
systemctl --user enable --now waydeck.service
systemctl --user status waydeck.service
```

Or run directly in the foreground:

```bash
waydeck-server run --mode compositor
```
