---
title: 系统架构设计
description: waydeck 的 Workspace Crate 划分与端到端零拷贝串流管线。
---

## Workspace Crates

| Crate | 职责 |
| --- | --- |
| `waydeck-proto` | 传输协议结构体（`HdrMetadata`、`PixelFormat`、`VideoCodec`、`InputEvent`）、Reed-Solomon FEC 与封包 |
| `waydeck-sync` | 时钟同步、软件 PLL 帧节拍器（`FramePacer`）与自适应码率/码控（`AdaptiveLinkController`） |
| `waydeck-compat-moonlight` | Moonlight HTTP/HTTPS 配对、RTSP 协商、mDNS `_nvstream._tcp`、ENet 控制（`0x010e` HDR、震动、输入）与 RTP/FEC |
| `waydeck-server` | Smithay 无头合成器、Vulkan/VAAPI 编码器、PipeWire+Opus 音频、`/dev/uinput` 手柄、应用/插件管理及内嵌 Vue 3 WebUI |

## 端到端帧路径

```text
游戏 / XWayland / 嵌套桌面
   │  DMA-BUF + 显式同步 (linux-drm-syncobj-v1)
   ▼
Smithay 无头合成器 (wl_output + wp_color_manager_v1)
   │  零拷贝 DMA-BUF 租约
   ▼
Vulkan Compute (bgra_to_nv12.comp → NV12 / P010)
   │  显存到显存
   ▼
FFmpeg 硬件编码 (hevc_vulkan / h264_vulkan / VAAPI)
   │  RTP + Reed-Solomon FEC (UDP 47998)
   ▼
Moonlight 客户端 (macOS / Windows / Linux / iOS / Android / TV)
```
