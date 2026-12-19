---
title: 核心特性详解
description: waydeck v0.2.0 已实现的全部核心功能与技术特性。
---

## 1. 无头 Wayland 与 XWayland 合成器

- **无需物理显示器**：基于 Smithay 实现无头 Wayland 合成器（`waydeck-server --mode compositor`），不依赖物理屏幕或显卡欺骗器，完全不干扰宿主机桌面。
- **原生分辨率与 Aspect-Fit**：按客户端分辨率与刷新率动态调整输出，自动等比缩放并维持跨 Wayland/XWayland 窗口焦点。
- **零拷贝 DMA-BUF 与显式同步**：实现 `zwp_linux_dmabuf_v1` 与 `wp_linux_drm_syncobj_v1`，渲染帧直接通过显存进入编码器。
- **软件光标自动隐藏**：空闲时隐藏光标，遵循 `CursorImageStatus::Hidden`、透明 Wine/SDL 光标、`zwp_pointer_constraints_v1` 与 `zwp_relative_pointer_manager_v1`。

## 2. 端到端 HDR10 与 Wayland 色彩管理

- **Wayland `wp_color_manager_v1`**：按会话动态通告 SDR / HDR10 能力，支持 `Sdr`、`Hdr10Pq`、`ScRgbLinear`（FP16）与 `HdrHlg` 表面。
- **10-bit P010 硬件编码**：Vulkan Compute Shader（`bgra_to_nv12.comp`）与 Vulkan/VAAPI 桥接层在 GPU 上直接将 8-bit、10-bit（`2101010`）及 FP16 scRGB 转为 NV12 或 10-bit P010（BT.2020 / PQ）。
- **实时 HDR10 元数据信令**：注入 SMPTE ST 2086 与 MaxCLL/MaxFALL 元数据，并通过 Moonlight `PTYPE_HDR_INFO`（`0x010e`）ENet 包实时通知客户端。

## 3. 零拷贝视频编码与弱网优化

- **Vulkan 与 VAAPI 双后端**：优先使用 `hevc_vulkan` / `h264_vulkan`，并提供 VAAPI 回退。
- **自适应码率与弱网保护**：支持码控策略切换、自适应 VBV、`SO_SNDBUF` 上限控制、IDR 风暴冷却保护与 UDP Reed-Solomon FEC。

## 4. 音频隔离、外设输入与主机手柄安全

- **独立 PipeWire 虚拟音频**：创建专属 `waydeck-sink` 并通过 Opus 编码（UDP `48000`），与宿主机扬声器完全隔离。
- **虚拟 Xbox 360 手柄与震动回传**：通过 `/dev/uinput` 模拟 Xbox 360 手柄（`045e:028e`）并回传 `FF_RUMBLE` 力反馈。
- **宿主机物理手柄隔离**：通过 `bubblewrap`（`bwrap`）在会话内屏蔽宿主机 `event*`、`js*`、`hidraw*`、`/dev/bus/usb/*` 与对应 ALSA 节点。

## 5. 内置 WebUI

- **单文件 Vue 3 控制台**：内嵌于 `waydeck-server`（`http://127.0.0.1:47990/`），提供 **概览**、**配对**、**调优**、**应用** 与 **插件** 五大标签页。

## 6. 串流参数调整工具框（OSD）

- **串流画面内直接调节**：停靠屏幕边缘的浮动按钮 + 贴边全高控制侧栏，游戏中即可切换串流策略（画质优先 / 均衡 / 流畅优先）与分辨率预设（原生 / 1080p / 860p / 720p），并显示实时码率、分辨率、刷新率、宿主管线延迟与网络质量。
- **虚拟键盘与顶部精简信息**：QWERTY 软键盘可向焦点窗口注入按键；顶部精简信息浮窗在画面顶部居中单行显示码率、延迟、帧率与网络等级。
- **客户端无关**：全部由服务端合成进视频帧（Vulkan 编码后端），任何原版 Moonlight 客户端无需插件即可使用。详见 [串流参数调整工具框（OSD）](/zh-cn/features/stream-control-panel/)。
