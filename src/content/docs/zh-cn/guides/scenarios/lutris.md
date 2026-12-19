---
title: Lutris
description: 在无头 Waydeck 会话中串流 Lutris 管理的游戏，包括 Wine/Proton 运行环境与直接启动游戏。
---

Lutris 是 `~/.config/waydeck/apps.toml` 默认提供的启动器入口之一，适合需要 Wine/Proton 前缀或不在 Steam 中管理的游戏。

## 环境要求

- 安装 `lutris` 以及游戏所需的 Wine/Proton 运行环境。
- 为 X11 游戏和启动器安装 `xorg-xwayland`。Lutris 窗口会在无头 Wayland 会话中通过 XWayland 运行。
- Lutris 前缀与游戏存档放在 `$HOME` 下即可；Waydeck 与启动器共享同一用户目录。

## 基本流程

1. 启动 Waydeck 无头合成器会话并完成 Moonlight 配对。
2. 在 Moonlight 应用列表中选择 **Lutris**。
3. 按需登录 Lutris 所需的商店或后端，然后从 Lutris 游戏库启动游戏。

## 让游戏直接启动

Lutris 可以为每款游戏保存运行环境和参数。如果游戏会先打开商店启动器，请在 Lutris 的游戏配置中调整，而不是改 Waydeck：

- 在 Lutris 中打开游戏的 **配置（Configure）** 对话框。
- 在 **游戏选项（Game options）** 中，将可执行文件指向游戏本体（如果游戏支持直接启动）。
- 如果游戏提供跳过启动器参数，请添加到游戏参数中。该参数因游戏而异，请以游戏官方说明为准。
- 除非游戏强制要求，否则避免串联多层启动器（例如 Lutris → Steam → 第三方启动器）。

:::tip[只保留一层手柄映射]
Waydeck 已提供虚拟 Xbox 360 手柄。如果出现按键重复或二次映射，先在该游戏的 Lutris 配置中关闭手柄重映射，再重新测试，不要先改 Waydeck 的全局设置。
:::

## 常见问题检查

- 出现空白窗口通常是 Wine 前缀不完整，先在宿主机桌面的 Lutris 中测试游戏。
- 鼠标无法离开 Lutris 窗口时，检查是否已安装 XWayland，并确认游戏窗口获得焦点。
- 没有声音时，先在宿主机 Lutris 中确认游戏本身能出声；Waydeck 抓取的是隔离会话的 PipeWire 音频 sink。
- 出现低帧率或线程被分配到小核时，见 [sched-ext 调度策略](/zh-cn/troubleshooting/sched-ext/)。

## 何时改用其他场景

- Steam 管理的游戏见 [Steam](/zh-cn/guides/scenarios/steam/)。
- 需要完整桌面工作流时，见[独立 KDE 桌面](/zh-cn/guides/scenarios/kde-desktop/)或[当前桌面串流](/zh-cn/guides/scenarios/current-desktop/)。
