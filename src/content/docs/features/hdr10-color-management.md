---
title: HDR10 & Color Management
description: How waydeck implements Wayland wp_color_manager_v1, 10-bit P010 encoding, and Moonlight HDR signaling.
---

## Wayland `wp_color_manager_v1`

`waydeck` implements the `wp_color_manager_v1` protocol (`crates/waydeck-server/src/compositor/color_management.rs`) directly inside its headless Smithay compositor:

- **Dynamic Output Capabilities**: When a Moonlight client negotiates a 10-bit HDR10 session (`PixelFormat::P010Bt2020`), the compositor switches the virtual output's preferred image description to BT.2020 + ST.2084 PQ and notifies connected clients via `image_description_changed` and `preferred_changed`.
- **Supported Client Surface Color Spaces**:
  - `Sdr`: Standard sRGB / BT.709 gamma-encoded surfaces.
  - `Hdr10Pq`: BT.2020 primaries + SMPTE ST.2084 PQ transfer function (`Abgr2101010` / `Xbgr2101010`).
  - `ScRgbLinear`: Windows / Wine / Proton extended linear scRGB (`Abgr16161616f` / `Xbgr16161616f`, `1.0 = 80 nits`).
  - `HdrHlg`: BT.2020 primaries + ARIB STD-B67 HLG transfer function.

## GPU Shader & Encoder Pipeline

1. **Vulkan Compute (`bgra_to_nv12.comp`)**: Samples incoming DMA-BUF / SHM textures (8-bit BGRA/RGBA, 10-bit `2101010`, or FP16 scRGB), applies color-space conversion and PQ OETF where required, and writes 10-bit P010 (`Y` + interleaved `UV` planes) directly in VRAM.
2. **FFmpeg Vulkan / VAAPI Bridges**: `VideoEncoder::set_hdr_metadata` passes SMPTE ST 2086 mastering display primaries, D65 white point, min/max luminance, MaxCLL, and MaxFALL to `ffmpeg_vk_bridge.c` / `ffmpeg_vaapi_bridge.c` for bitstream SEI emission.
3. **Moonlight `PTYPE_HDR_INFO` (`0x010e`)**: `MoonlightControlServer::send_hdr_mode` sends the 27-byte `PTYPE_HDR_INFO` ENet packet on session start and whenever live mastering metadata updates.
