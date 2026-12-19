---
title: 问题排查
description: 从常见问题、权限与端口，到自定义调度策略导致的性能问题。
---

本目录收集实际使用中的排查说明。针对具体场景，也请阅读对应的[使用指南](/zh-cn/guides/scenarios/steam/)。

| 主题 | 什么时候看 |
| --- | --- |
| [场景使用注意](/zh-cn/troubleshooting/scenario-pitfalls/) | 启动器、重复输入、窗口焦点、XWayland、桌面捕获授权 |
| [权限与端口](/zh-cn/troubleshooting/permissions-and-ports/) | `/dev/uinput`、GPU 编码节点、防火墙规则 |
| [sched-ext 调度策略](/zh-cn/troubleshooting/sched-ext/) | 自定义调度器下低帧率或游戏线程落到小核 |

## 排查前先确认

1. 先在宿主机桌面确认游戏能直接启动并正常出声，再放到 Waydeck 会话中测试。
2. 安装或修改应用/插件后，刷新 Moonlight 应用列表。
3. 游戏会先打开第三方启动器时，在 Steam 或 Lutris 中为游戏设置跳过启动器参数。
4. 手柄映射只保留一层：Waydeck、Steam Input 或 Lutris，不要多层同时映射。
5. WebUI（`47990`）默认只绑定 `127.0.0.1`，除非明确需要，不要暴露到不可信网络。
