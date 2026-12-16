---
title: Pairing & Moonlight Clients
description: How to pair Moonlight clients via WebUI or CLI and configure streaming quality.
---

## Supported Clients

| Platform | Client | Notes |
| --- | --- | --- |
| macOS / Windows / Linux | Moonlight | Supports HEVC/H.264, 10-bit HDR10, keyboard/mouse, and gamepad rumble |
| iOS / iPadOS | Moonlight | Native aspect ratio full-screen streaming |
| Android Phone / Tablet / TV | Moonlight | LAN mDNS discovery (`_nvstream._tcp`) or manual host IP |

## Pairing Workflow

1. Open **Moonlight** on your client device and select your Linux host (discovered via mDNS or added by IP).
2. Moonlight displays a 4-digit PIN. Submit it using either method:
   - **WebUI**: Open `http://127.0.0.1:47990/`, switch to the **Pairing** tab, and enter the PIN.
   - **CLI**:
     ```bash
     waydeck-server moonlight-pin <PIN>
     ```
3. Pick an app (e.g. Steam Big Picture, Lutris, or a desktop session) and start streaming.

## Tuning & Rate Control

Open the **Tuning** tab in the WebUI (`http://127.0.0.1:47990/`) to adjust:

- **Resolution Preset**: Match the client's native resolution or force a target preset (`1080p`, `1440p`, etc.) while preserving aspect ratio.
- **Rate Control Strategy**: Choose between quality-focused, smooth/low-latency, or fixed bitrate modes depending on LAN vs. WAN/Tailscale conditions.
