---
title: 权限与常见问题排查
description: 处理 /dev/uinput 权限、GPU 编码节点检测与防火墙端口放行。
---

## `/dev/uinput` 权限（虚拟手柄）

虚拟 Xbox 360 手柄需要对 `/dev/uinput` 具备读写权限。

- 在 `--mode compositor` 模式下，键鼠输入直接注入 Smithay `wl_seat`，无需额外 udev 规则。
- 仅在显式启用 `--uinput-kbm` 时，才需要安装 udev 规则：
  ```bash
  sudo cp /usr/share/waydeck/99-waydeck-uinput.rules /etc/udev/rules.d/
  sudo udevadm control --reload-rules && sudo udevadm trigger
  ```

## 检查 GPU 与编码器状态

运行 `waydeck-server probe-gpu` 确认：
- Vulkan 设备及 `VK_KHR_video_encode_queue` / `VK_KHR_video_encode_h265` 扩展
- 可访问的 `/dev/dri/renderD*` 节点
- `/dev/uinput` 读写权限是否就绪

## 防火墙放行建议

在局域网或 Tailscale 网口放行 TCP `47984`、`47989`、`48010` 与 UDP `47998`、`47999`、`48000`（以及 mDNS UDP `5353`）。WebUI 端口 `47990` 建议默认仅绑定 `127.0.0.1`。
