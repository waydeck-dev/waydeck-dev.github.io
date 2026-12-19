---
title: Distro Support
description: waydeck's Linux distribution support policy and installation methods — Arch Linux, SteamOS, and CachyOS come first.
---

**Arch Linux, SteamOS, and CachyOS are waydeck's first-class distributions.** Every release is built, tested, and fixed on these three first; other distributions are supported through generic packages.

## First-class: Arch Linux, SteamOS, CachyOS

waydeck targets the Arch family natively. All three distributions share the same top priority:

- **Arch Linux** — the native development and release environment. The release pipeline builds `.pkg.tar.zst` directly inside an Arch container, along with an AUR `PKGBUILD` and an official static Pacman repository.
- **SteamOS** — the Arch-based handheld and living-room OS. It reuses the exact same Arch package, making a handheld or console a great streaming host.
- **CachyOS** — an Arch-based performance-focused distribution that also uses the same Arch package; its tuned kernel and sched-ext schedulers pair well with waydeck (see [sched-ext scheduling](/troubleshooting/sched-ext/)).

The Arch family ranks first because waydeck relies on recent kernels, Mesa, and FFmpeg (Vulkan hardware encoding, zero-copy DMA-BUF, and more). Rolling-release Arch distributions pick up those improvements first, avoiding compatibility issues from older library versions.

## Installation

| Distribution & source | How to install |
| --- | --- |
| Arch Linux / CachyOS · Release package | `sudo pacman -U ./waydeck-*.pkg.tar.zst` |
| Arch Linux / CachyOS · Official static Pacman repo | Add the repo below, then run `sudo pacman -Sy waydeck` |
| Arch Linux / CachyOS · AUR (`waydeck` / `waydeck-git`) | `yay -S waydeck` |
| SteamOS · Same package as Arch | Disable the read-only root, then `sudo pacman -U ./waydeck-*.pkg.tar.zst` |

### Official static Pacman repository

Append the following to `/etc/pacman.conf`:

```ini
[waydeck]
SigLevel = Optional TrustAll
Server = https://waydeck-dev.github.io/waydeck/$arch
```

Then install and keep it updated with the rest of the system:

```bash
sudo pacman -Sy waydeck
sudo pacman -Syu
```

### SteamOS notes

SteamOS uses a read-only root filesystem. Temporarily disable the read-only protection before installing, and re-enable it afterwards:

```bash
sudo steamos-readonly disable
sudo pacman -U ./waydeck-*.pkg.tar.zst
sudo steamos-readonly enable
```

:::caution[You may need to reinstall after a system update]
SteamOS updates can reset the root filesystem. If the waydeck commands disappear after a system upgrade, simply reinstall using the steps above. Optional dependencies such as `xorg-xwayland`, `bubblewrap`, and `avahi` are also installed with `pacman`.
:::

## Compatible support

The following options work too, but are second priority: they are produced by generic packaging and are not the primary tested targets of every release.

| System & package | How to install |
| --- | --- |
| Debian / Ubuntu (`.deb`) | `sudo apt install ./waydeck_*_amd64.deb` |
| Fedora / RHEL (`.rpm`) | `sudo dnf install ./waydeck-*.x86_64.rpm` |
| Other Linux distributions (portable tarball) | Extract `waydeck-*-x86_64-linux.tar.gz` and deploy the binaries and systemd units as needed |
| Any distribution (build from source) | See [Installation & Quick Start](/guides/getting-started/) |

## General requirements

- **Architecture**: x86_64 Linux with a systemd user session.
- **GPU**: a GPU with Vulkan video encoding and reasonably recent Mesa / drivers; install `libva` if you need the VAAPI fallback.
- **Desktop environment**: none required — your host desktop stays untouched. Optionally install `xorg-xwayland` for X11 games and launchers, `bubblewrap` to isolate host gamepads, and `avahi` for mDNS discovery.
