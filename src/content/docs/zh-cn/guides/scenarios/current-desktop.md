---
title: 当前桌面串流
description: 通过内置 Desktop 应用或独立 waydeck-desktop 进程串流正在使用的桌面。
---

当前桌面串流捕获已有的图形会话，而不是新建无头会话。Waydeck 提供两种形态：

- **内置 `Desktop` 应用**（`--mode compositor`）：推荐在 Waydeck 已作为服务运行时使用。已配对设备无需重新配对，选择 `Desktop` 后当前会话切换为屏幕捕获。
- **独立 `waydeck-desktop` 进程**：不启动无头合成器，直接捕获当前桌面，使用独立端口族（默认 `48989`，WebUI `48990`）与配置目录 `~/.config/waydeck-desktop`。

## 环境要求

- 正在运行的图形会话，支持 `xdg-desktop-portal` ScreenCast 与 PipeWire。
- 首次连接时需要在宿主机授权屏幕共享。
- 需要 `/dev/uinput` 权限，用于向被捕获桌面注入键鼠输入。

## 内置 Desktop 应用

1. 启动 Waydeck 无头合成器服务并完成 Moonlight 配对。
2. 刷新 Moonlight 应用列表，选择 **Desktop**。
3. 在宿主机确认 ScreenCast 授权框，并选择要串流的显示器。portal 令牌会保存，便于后续重连。

会话期间，Waydeck 捕获默认输出设备的 monitor 作为音频源，并通过 `/dev/uinput` 注入键鼠。会话结束后会恢复隔离的 `waydeck-sink`。

## 独立 waydeck-desktop

在图形用户会话中运行：

```bash
waydeck-desktop
```

常用参数：

```bash
waydeck-desktop --audio monitor --codec hevc --fps 60 --bitrate-kbps 20000
```

完整参数与 systemd 用户服务模板见主仓库的 `waydeck-desktop` 文档。

## 注意事项

- 桌面捕获仅支持 SDR，HDR 桌面捕获尚未实现。
- 相比无头游戏串流，桌面捕获多一层合成与 ScreenCast 导出，延迟更高。玩游戏时优先使用 [Steam](/zh-cn/guides/scenarios/steam/) 或 [Lutris](/zh-cn/guides/scenarios/lutris/)。
- 被捕获桌面与远端共享同一套键鼠注入，避免同时操作宿主机。
- 分辨率变化或显示器热插拔可能触发 PipeWire 重协商；画面卡住时请重连会话。
- 如果需要的是另一个隔离桌面，而不是当前桌面，见[独立 KDE 桌面](/zh-cn/guides/scenarios/kde-desktop/)。
