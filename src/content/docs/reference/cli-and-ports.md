---
title: CLI, Ports & Data Layout
description: Reference for waydeck-server CLI subcommands, network ports, and configuration/state paths.
---

## CLI Subcommands

```bash
# Start the headless compositor & Moonlight server
waydeck-server run --mode compositor

# Inspect Vulkan GPUs, encode extensions, DRM render nodes, and /dev/uinput
waydeck-server probe-gpu

# Run a zero-copy GPU compute + hardware encode benchmark
waydeck-server benchmark --encoder vulkan --codec hevc --width 2560 --height 1664 --fps 60 --frames 180

# Submit a 4-digit Moonlight pairing PIN
waydeck-server moonlight-pin <PIN>

# List configured apps and installed plugins
waydeck-server list-apps
waydeck-server list-plugins
```

## Network Ports

| Port | Protocol | Purpose |
| --- | --- | --- |
| `47984` | TCP (HTTPS) | Moonlight pairing & encrypted session API |
| `47989` | TCP (HTTP) | Moonlight serverinfo & pairing endpoint |
| `47990` | TCP (HTTP) | Embedded WebUI & PIN/management API |
| `47998` | UDP | RTP + Reed-Solomon FEC video stream |
| `47999` | UDP (ENet) | Control channel (input, rumble, HDR info) |
| `48000` | UDP | Opus audio stream |
| `48010` | TCP | RTSP session negotiation |
| `5353` | UDP (mDNS) | `_nvstream._tcp` LAN host discovery |

## Configuration & State Paths

Upgrading `waydeck` never overwrites user configuration or state directories:

- `~/.config/waydeck/apps.toml` — Launcher catalog
- `~/.config/waydeck/env` — Optional environment overrides (`RUST_LOG`, `WAYDECK_MODE`, ports)
- `~/.config/waydeck/moonlight/` — Paired client certificates & identity store
- `~/.local/state/waydeck/logs/server.log` — Server logs
- `~/.local/state/waydeck/server.pid` — Runtime PID file
