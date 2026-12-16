---
title: System Architecture
description: Workspace crate layout and end-to-end streaming pipeline in waydeck.
---

## Workspace Crates

| Crate | Responsibility |
| --- | --- |
| `waydeck-proto` | Wire protocol structs (`HdrMetadata`, `PixelFormat`, `VideoCodec`, `InputEvent`), Reed-Solomon FEC, and packet framing |
| `waydeck-sync` | Clock synchronization, software PLL frame pacer (`FramePacer`), and adaptive bitrate/rate-control (`AdaptiveLinkController`) |
| `waydeck-compat-moonlight` | Moonlight HTTP/HTTPS pairing, RTSP negotiation, mDNS `_nvstream._tcp`, ENet control (`0x010e` HDR, rumble, input), and RTP/FEC |
| `waydeck-server` | Smithay headless compositor, Vulkan/VAAPI encoder, PipeWire+Opus audio, `/dev/uinput` gamepad, app/plugin manager, and embedded Vue 3 WebUI |

## End-to-End Frame Path

```text
Game / XWayland / Nested DE
   │  DMA-BUF + Explicit Sync (linux-drm-syncobj-v1)
   ▼
Smithay Headless Compositor (wl_output + wp_color_manager_v1)
   │  Zero-copy DMA-BUF lease
   ▼
Vulkan Compute (bgra_to_nv12.comp → NV12 / P010)
   │  VRAM-to-VRAM
   ▼
FFmpeg Hardware Encode (hevc_vulkan / h264_vulkan / VAAPI)
   │  RTP + Reed-Solomon FEC (UDP 47998)
   ▼
Moonlight Client (macOS / Windows / Linux / iOS / Android / TV)
```
