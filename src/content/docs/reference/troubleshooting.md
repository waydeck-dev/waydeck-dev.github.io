---
title: Troubleshooting & Permissions
description: Common setup issues including /dev/uinput, Vulkan encode nodes, and firewall ports.
---

## `/dev/uinput` Permissions (Virtual Gamepad)

The virtual Xbox 360 gamepad requires read/write access to `/dev/uinput`.

- In `--mode compositor`, keyboard and mouse are injected directly into the Smithay `wl_seat`, so no extra udev rules are needed for keyboard/mouse.
- Only install `99-waydeck-uinput.rules` if you opt into `--uinput-kbm`:
  ```bash
  sudo cp /usr/share/waydeck/99-waydeck-uinput.rules /etc/udev/rules.d/
  sudo udevadm control --reload-rules && sudo udevadm trigger
  ```

## Checking GPU & Encoder Readiness

Run `waydeck-server probe-gpu` to verify:
- Vulkan device and `VK_KHR_video_encode_queue` / `VK_KHR_video_encode_h265` support
- Accessible `/dev/dri/renderD*` node
- `/dev/uinput` read/write readiness

## Firewall Ports

Ensure TCP `47984`, `47989`, `48010` and UDP `47998`, `47999`, `48000` (plus UDP `5353` for mDNS) are allowed on your LAN/Tailscale interface. Keep `47990` (WebUI) bound to `127.0.0.1` unless you intentionally expose it on a trusted network.
