---
title: 独立 KDE 桌面
description: 在 Waydeck 无头 Wayland 会话中运行隔离的嵌套 KDE Plasma 桌面。
---

独立 KDE 桌面是一个 Waydeck 插件，会在无头合成器内启动嵌套的 `kwin_wayland + plasmashell` 会话。它是独立的隔离桌面，而不是宿主机当前桌面的捕获。

## 环境要求

- `kwin_wayland` 与 `plasmashell`（KDE Plasma 6）
- `bubblewrap`（`bwrap`）
- `dbus-run-session`（来自 `dbus`）

## 安装与启用

在 [`waydeck-plugin-kde`](https://github.com/waydeck-dev/waydeck-plugin-kde) 仓库中执行：

```bash
make install-user
```

插件会安装到 `~/.local/share/waydeck/plugins/kde-desktop/`。随后打开 Waydeck WebUI（`http://127.0.0.1:47990/`），进入 **插件管理** 标签页，点击 **重新扫描插件**。Moonlight 应用列表会热更新，无需重启 Waydeck。

在 Moonlight 中选择 **KDE Plasma Desktop** 即可启动会话。

## 隔离与共享范围

- KDE 配置（`kwinrc`、`plasmashellrc`、桌面小部件配置、`kdeglobals` 等）保存在 `$WAYDECK_PLUGIN_STATE_DIR`，不会影响宿主机 KDE 桌面配置。
- `$HOME`、Steam、Lutris、Wine/Proton 前缀与游戏存档与宿主机用户共享。
- 嵌套桌面会自动匹配当前 Moonlight 会话分辨率。
- 强制单平面合成，避免零拷贝串流时闪烁。

## 适用场景

需要完整桌面工作流（文件管理器、浏览器、系统设置，或依赖桌面的游戏），但不想影响宿主机桌面时，使用这个场景。

如果目标是纯游戏，直接启动 [Steam](/zh-cn/guides/scenarios/steam/) 或 [Lutris](/zh-cn/guides/scenarios/lutris/) 更高效，可以少一层嵌套合成器。如果想串流正在使用的宿主机桌面，见[当前桌面串流](/zh-cn/guides/scenarios/current-desktop/)。

## 注意事项

- 首次启动需要 KDE 在隔离会话中初始化，可能稍慢。
- 游戏窗口需在嵌套桌面内保持焦点；如果启动器窗口留在最前面，它也会被一起串流。
- KDE 会话出现闪烁或卡顿时，先确认插件环境变量完整，再调整 Waydeck 编码设置。
- 自定义 CPU 调度策略导致低帧率时，见 [sched-ext 调度策略](/zh-cn/troubleshooting/sched-ext/)。
