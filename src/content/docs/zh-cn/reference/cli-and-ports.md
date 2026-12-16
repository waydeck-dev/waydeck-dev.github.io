---
title: CLI 命令、端口与目录
description: waydeck-server 常用命令行参数、网络端口说明与配置/状态目录规范。
---

## 常用 CLI 命令

```bash
# 启动无头合成器与 Moonlight 服务端
waydeck-server run --mode compositor

# 探测 Vulkan GPU、编码扩展、DRM 节点与 /dev/uinput 就绪状态
waydeck-server probe-gpu

# 运行零拷贝 GPU 计算 + 硬编吞吐与延迟基准测试
waydeck-server benchmark --encoder vulkan --codec hevc --width 2560 --height 1664 --fps 60 --frames 180

# 提交 4 位 Moonlight 配对 PIN 码
waydeck-server moonlight-pin <PIN>

# 列出已配置应用与已安装插件
waydeck-server list-apps
waydeck-server list-plugins
```

## 网络端口

| 端口 | 协议 | 用途 |
| --- | --- | --- |
| `47984` | TCP (HTTPS) | Moonlight 配对与加密会话接口 |
| `47989` | TCP (HTTP) | Moonlight serverinfo 与配对入口 |
| `47990` | TCP (HTTP) | 内置 WebUI 与 PIN/管理接口 |
| `47998` | UDP | RTP + Reed-Solomon FEC 视频流 |
| `47999` | UDP (ENet) | 控制通道（键鼠手柄输入、震动、HDR 信息） |
| `48000` | UDP | Opus 音频流 |
| `48010` | TCP | RTSP 会话协商 |
| `5353` | UDP (mDNS) | `_nvstream._tcp` 局域网主机发现 |

## 配置与状态目录

升级 `waydeck` 不会覆盖用户配置与运行状态目录：

- `~/.config/waydeck/apps.toml` — 应用启动器目录
- `~/.config/waydeck/env` — 可选环境变量覆盖（`RUST_LOG`、`WAYDECK_MODE`、端口等）
- `~/.config/waydeck/moonlight/` — 已配对客户端证书与身份存储
- `~/.local/state/waydeck/logs/server.log` — 服务端日志
- `~/.local/state/waydeck/server.pid` — 运行时 PID 文件
