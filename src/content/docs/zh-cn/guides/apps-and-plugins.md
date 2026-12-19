---
title: 应用目录、插件与封面
description: 配置 apps.toml 启动项、安装桌面插件与自定义 Moonlight 封面图。
---

## 应用目录（`~/.config/waydeck/apps.toml`）

`waydeck` 从 `~/.config/waydeck/apps.toml` 读取启动器列表，支持热加载，无需重启正在运行的串流服务。

你可以在 WebUI 的 **应用（Apps）** 标签页直接增删改，或通过命令行查看：

```bash
waydeck-server list-apps
```

## 插件体系

嵌套桌面环境或独立会话启动器（例如基于 `waydeck-plugin-kde` 的隔离 KDE Plasma 桌面）以插件形式提供，安装与使用见[独立 KDE 桌面](/zh-cn/guides/scenarios/kde-desktop/)：

- **WebUI**：在 **插件（Plugins）** 标签页浏览在线仓库，一键安装、卸载或启动插件。
- **命令行**：
  ```bash
  waydeck-server list-plugins
  ```

## 自定义封面与缓存刷新

安装 `librsvg`（`rsvg-convert`）后，`waydeck` 会自动生成带系统应用 Logo（Steam、Lutris、KDE 等）的 SVG/PNG 封面，也支持为应用或插件配置自定义封面与描述。封面资产的哈希值会融入 Moonlight 数字 App ID，确保修改封面后客户端自动刷新缓存。
