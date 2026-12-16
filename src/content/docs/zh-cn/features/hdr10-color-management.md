---
title: HDR10 与色彩管理
description: waydeck 如何实现 Wayland wp_color_manager_v1、10-bit P010 编码与 Moonlight HDR 信令。
---

## Wayland `wp_color_manager_v1`

`waydeck` 在无头 Smithay 合成器内直接实现了 `wp_color_manager_v1` 协议（`crates/waydeck-server/src/compositor/color_management.rs`）：

- **动态输出能力通告**：当 Moonlight 客户端协商 10-bit HDR10 会话（`PixelFormat::P010Bt2020`）时，合成器将虚拟输出首选描述切换为 BT.2020 + ST.2084 PQ，并通过 `image_description_changed` 与 `preferred_changed` 通知客户端。
- **支持的客户端表面色彩空间**：
  - `Sdr`：标准 sRGB / BT.709 伽马表面。
  - `Hdr10Pq`：BT.2020 色域 + SMPTE ST.2084 PQ 传递函数（`Abgr2101010` / `Xbgr2101010`）。
  - `ScRgbLinear`：Windows / Wine / Proton 扩展线性 scRGB（`Abgr16161616f` / `Xbgr16161616f`，`1.0 = 80 nits`）。
  - `HdrHlg`：BT.2020 色域 + ARIB STD-B67 HLG 传递函数。

## GPU 着色器与编码管线

1. **Vulkan Compute（`bgra_to_nv12.comp`）**：直接在显存内采样 DMA-BUF / SHM 纹理（8-bit BGRA/RGBA、10-bit `2101010` 或 FP16 scRGB），按需完成色域矩阵转换与 PQ OETF，输出 10-bit P010（`Y` 与交织 `UV` 平面）。
2. **FFmpeg Vulkan / VAAPI 桥接**：`VideoEncoder::set_hdr_metadata` 将 SMPTE ST 2086 母版原色、D65 白点、最大/最小亮度、MaxCLL 与 MaxFALL 传入 `ffmpeg_vk_bridge.c` / `ffmpeg_vaapi_bridge.c` 写入码流 SEI。
3. **Moonlight `PTYPE_HDR_INFO`（`0x010e`）**：`MoonlightControlServer::send_hdr_mode` 在会话启动及母版元数据变化时发送 27 字节 ENet 控制包，驱动客户端实时开启/更新 HDR 显示。
