---
title: 配对与 Moonlight 客户端
description: 如何通过 WebUI 或命令行完成 Moonlight 设备配对及串流画质调优。
---

## 支持的客户端

| 平台 | 客户端 | 说明 |
| --- | --- | --- |
| macOS / Windows / Linux | Moonlight | 支持 HEVC/H.264、10-bit HDR10、键鼠与手柄震动 |
| iOS / iPadOS | Moonlight | 支持原生屏幕比例全屏串流 |
| Android 手机 / 平板 / 电视 | Moonlight | 支持 mDNS（`_nvstream._tcp`）局域网发现或手动 IP 添加 |

## 配对流程

1. 在客户端打开 **Moonlight**，选择发现的宿主机（或手动输入 IP）。
2. Moonlight 会显示 4 位数字 PIN 码，通过任意一种方式提交：
   - **WebUI**：访问 `http://127.0.0.1:47990/`，切到 **配对（Pairing）** 标签页输入 PIN。
   - **命令行**：
     ```bash
     waydeck-server moonlight-pin <PIN>
     ```
3. 选择应用即可开始游玩。使用说明见 [Steam](/zh-cn/guides/scenarios/steam/)、[Lutris](/zh-cn/guides/scenarios/lutris/)、[独立 KDE 桌面](/zh-cn/guides/scenarios/kde-desktop/)或[当前桌面串流](/zh-cn/guides/scenarios/current-desktop/)。

## 画质与码控调优

在 WebUI（`http://127.0.0.1:47990/`）的 **调优（Tuning）** 标签页可调整：

- **分辨率预设**：自动匹配客户端原生分辨率，或在保持比例的前提下选择 `1080p`、`1440p` 等预设。
- **码控策略**：按局域网或 WAN/Tailscale 场景切换画质优先、流畅低延迟或固定码率策略。
