---
title: Feature Overview
description: Comprehensive overview of all implemented capabilities in waydeck v0.2.0.
---

## 1. Headless Wayland & XWayland Compositor

- **Zero-Monitor Operation**: Powered by Smithay, `waydeck-server --mode compositor` creates an isolated headless Wayland display (`wl_output`) with no physical monitor or dummy plug required.
- **Dynamic Resolution & Aspect-Fit**: Matches each Moonlight client's resolution and refresh rate, scaling and letterboxing surfaces cleanly while maintaining window focus.
- **Zero-Copy DMA-BUF & Explicit Sync**: Implements `zwp_linux_dmabuf_v1` and `wp_linux_drm_syncobj_v1` so GPU frames pass directly into the encoder without CPU readback.
- **Automatic Software Cursor Hiding**: Hides the cursor until pointer activity arrives and honors `CursorImageStatus::Hidden`, transparent XWayland/Wine/SDL cursors, `zwp_pointer_constraints_v1`, and `zwp_relative_pointer_manager_v1`.

## 2. End-to-End HDR10 & Wayland Color Management

- **Wayland `wp_color_manager_v1`**: Advertises SDR and HDR10 capabilities dynamically per session and supports `Sdr`, `Hdr10Pq`, `ScRgbLinear` (FP16), and `HdrHlg` client surfaces.
- **10-bit P010 GPU Encoding**: Vulkan compute shaders (`bgra_to_nv12.comp`) and FFmpeg Vulkan/VAAPI bridges convert 8-bit, 10-bit (`2101010`), and FP16 scRGB surfaces directly to NV12 or 10-bit P010 (BT.2020 / PQ).
- **Live HDR10 Metadata Signaling**: Injects SMPTE ST 2086 mastering display & MaxCLL/MaxFALL metadata into the bitstream and sends Moonlight `PTYPE_HDR_INFO` (`0x010e`) ENet packets.

## 3. Zero-Copy Video Encoding & WAN Optimization

- **Vulkan & VAAPI Backends**: Uses `hevc_vulkan` / `h264_vulkan` (with VAAPI fallback) for low-latency hardware encoding.
- **Adaptive Bitrate & Rate Control**: Supports configurable rate-control strategies, adaptive VBV sizing, `SO_SNDBUF` capping, IDR storm cooldown guards, and Reed-Solomon FEC over UDP.

## 4. Audio Isolation, Input & Host Gamepad Safety

- **Isolated PipeWire Audio**: Creates a dedicated `waydeck-sink` virtual sink encoded with Opus (`48000` UDP), keeping game audio off host speakers.
- **Virtual Xbox 360 Controller & Rumble**: Exposes a `/dev/uinput` Xbox 360 gamepad (`045e:028e`) with `FF_RUMBLE` feedback to Moonlight clients.
- **Host Gamepad Isolation**: Uses `bubblewrap` (`bwrap`) to mask physical `event*`, `js*`, `hidraw*`, `/dev/bus/usb/*`, and matching ALSA nodes inside launched sessions.

## 5. Embedded WebUI

- **Single-File Vue 3 Console**: Compiled directly into `waydeck-server` (`http://127.0.0.1:47990/`) with **Overview**, **Pairing**, **Tuning**, **Apps**, and **Plugins** tabs.

## 6. In-Stream Control Panel (OSD)

- **Tune Without Leaving the Game**: An edge-docked floating button opens a full-height side panel to switch stream strategy (quality / balanced / smooth) and resolution presets (native / 1080p / 860p / 720p), with live bitrate, resolution, refresh rate, host pipeline latency, and network quality.
- **Virtual Keyboard & Compact HUD**: A QWERTY on-screen keyboard injects keys into the focused window; an optional top-center single-line HUD shows bitrate, latency, FPS, and network level.
- **Client-Agnostic**: Composited into video frames by the server (Vulkan encoder backend), so any stock Moonlight client works with no plugin. See [In-Stream Control Panel (OSD)](/features/stream-control-panel/).
