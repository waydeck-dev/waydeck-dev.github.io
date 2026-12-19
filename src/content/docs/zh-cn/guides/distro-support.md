---
title: 发行版适配
description: waydeck 的 Linux 发行版支持策略与安装方式：Arch Linux、SteamOS、CachyOS 为第一优先级。
---

**Arch Linux、SteamOS、CachyOS 是 waydeck 的第一优先级发行版。** 每个版本都在这三个发行版上优先构建、实测与修复问题；其余发行版以兼容方式提供通用安装包。

## 第一优先级：Arch Linux、SteamOS、CachyOS

waydeck 以 Arch 系发行版为原生目标平台。以下三个发行版同等优先：

- **Arch Linux** — 原生开发与发布环境。发布流水线直接在 Arch 容器中构建 `.pkg.tar.zst`，同时维护 AUR `PKGBUILD` 与官方静态 Pacman 源。
- **SteamOS** — 基于 Arch 的掌机与客厅系统，直接复用同一套 Arch 软件包，适合把掌机或主机作为串流服务端。
- **CachyOS** — 基于 Arch 的性能优化发行版，同样直接使用 Arch 软件包；其优化内核与 sched-ext 调度器可与 waydeck 配合使用（见 [sched-ext 调度策略](/zh-cn/troubleshooting/sched-ext/)）。

选择 Arch 系作为第一优先级，是因为 waydeck 依赖宿主机较新的内核、Mesa 与 FFmpeg（Vulkan 硬编、DMA-BUF 零拷贝等）；滚动更新的 Arch 系发行版能第一时间获得这些改进，避免旧库版本带来的兼容问题。

## 安装方式

| 发行版与来源 | 安装方式 |
| --- | --- |
| Arch Linux / CachyOS · Release 安装包 | `sudo pacman -U ./waydeck-*.pkg.tar.zst` |
| Arch Linux / CachyOS · 官方静态 Pacman 源 | 配置下方软件源后执行 `sudo pacman -Sy waydeck` |
| Arch Linux / CachyOS · AUR（`waydeck` / `waydeck-git`） | `yay -S waydeck` |
| SteamOS · 与 Arch 相同的安装包 | 解除只读后执行 `sudo pacman -U ./waydeck-*.pkg.tar.zst` |

### 官方静态 Pacman 源

在 `/etc/pacman.conf` 末尾添加：

```ini
[waydeck]
SigLevel = Optional TrustAll
Server = https://waydeck-dev.github.io/waydeck/$arch
```

之后即可安装与随系统一起更新：

```bash
sudo pacman -Sy waydeck
sudo pacman -Syu
```

### SteamOS 注意事项

SteamOS 使用只读根文件系统，安装前需要临时解除只读保护，安装完成后可以重新启用：

```bash
sudo steamos-readonly disable
sudo pacman -U ./waydeck-*.pkg.tar.zst
sudo steamos-readonly enable
```

:::caution[系统更新后可能需要重装]
SteamOS 的系统更新可能重置根文件系统，升级系统后如发现 waydeck 命令丢失，按上面的步骤重新安装即可。可选的 `xorg-xwayland`、`bubblewrap`、`avahi` 等依赖也通过 `pacman` 安装。
:::

## 兼容支持

以下方式同样可用，但属于第二优先级：它们由通用打包配置生成，不作为每个版本的优先实测目标。

| 系统与安装包 | 安装方式 |
| --- | --- |
| Debian / Ubuntu（`.deb`） | `sudo apt install ./waydeck_*_amd64.deb` |
| Fedora / RHEL（`.rpm`） | `sudo dnf install ./waydeck-*.x86_64.rpm` |
| 其他 Linux 发行版（便携压缩包） | 解压 `waydeck-*-x86_64-linux.tar.gz` 后按需部署二进制与 systemd 单元 |
| 任意发行版（源码编译） | 见 [安装与快速上手](/zh-cn/guides/getting-started/) |

## 通用要求

- **架构**：x86_64 Linux，使用 systemd 用户会话。
- **GPU**：支持 Vulkan 视频编码的显卡与较新的 Mesa / 驱动；需要 VAAPI 回退时安装 `libva`。
- **桌面环境**：不要求运行桌面环境，宿主机桌面可以保持原样；可选安装 `xorg-xwayland` 运行 X11 游戏与启动器、`bubblewrap` 隔离宿主机手柄、`avahi` 提供 mDNS 发现。
