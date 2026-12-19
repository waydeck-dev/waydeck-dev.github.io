---
title: 安装与快速上手
description: 通过预编译发行版包或源码编译安装 waydeck，并启动 systemd 用户服务。
---

## 1. 安装预编译安装包

前往 [GitHub Releases](https://github.com/waydeck-dev/waydeck/releases) 下载对应发行版安装包。**Arch Linux、SteamOS、CachyOS 为第一优先级**，每个版本都会优先在这三个发行版上构建与验证，也可通过静态 Pacman 源或 AUR 安装，详见 [发行版适配](/zh-cn/guides/distro-support/)。

- **Arch Linux / CachyOS**（原生 Pacman 包）：
  ```bash
  sudo pacman -U ./waydeck-*.pkg.tar.zst
  ```
- **SteamOS**（使用同一 Arch 安装包，需先临时解除只读根文件系统）：
  ```bash
  sudo steamos-readonly disable
  sudo pacman -U ./waydeck-*.pkg.tar.zst
  sudo steamos-readonly enable
  ```
- **Debian / Ubuntu**：
  ```bash
  sudo apt install ./waydeck_*_amd64.deb
  ```
- **Fedora / RHEL**：
  ```bash
  sudo dnf install ./waydeck-*.x86_64.rpm
  ```
- **便携压缩包**：解压 `waydeck-*-x86_64-linux.tar.gz`，按需安装 `waydeck-server`、`waydeck-probe` 与 `systemd/waydeck.service`。

:::tip[推荐可选依赖]
建议安装 `xorg-xwayland`（运行 X11 游戏与启动器）、`bubblewrap`（隔离宿主机物理手柄）、`librsvg`（生成应用封面图）与 `avahi`（支持 `_nvstream._tcp` mDNS 局域网发现）。
:::

## 2. 从源码编译

需要 Rust 工具链、`clang`、`pkg-config`、`shaderc`（`glslc`）、`nodejs`/`npm`，以及 FFmpeg（`libavcodec`、`libavutil`）、`libva`、`libdrm`、`libpipewire-0.3`、`opus`、`openssl` 开发头文件。

```bash
git clone https://github.com/waydeck-dev/waydeck.git
cd waydeck

# 1. 先构建内嵌 Vue 3 WebUI
cd webui && npm install --no-audit --no-fund && npm run build && cd ..

# 2. 编译 waydeck-server 与 waydeck-probe
cargo build --release --bin waydeck-server --bin waydeck-probe
```

## 3. 硬件探测与启动服务

检查 Vulkan 编码扩展、DRM 渲染节点与 `/dev/uinput` 权限：

```bash
waydeck-server probe-gpu
```

推荐通过 `systemd --user` 托管运行：

```bash
systemctl --user enable --now waydeck.service
systemctl --user status waydeck.service
```

或在前台直接运行：

```bash
waydeck-server run --mode compositor
```
