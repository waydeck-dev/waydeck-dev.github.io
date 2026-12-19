---
title: Steam
description: 在无头 Wayland 会话中串流 Steam 大屏幕模式，并通过启动参数让游戏跳过第三方启动器直接启动。
---

Steam 是 `~/.config/waydeck/apps.toml` 默认提供的启动器入口之一，会以大屏幕模式启动（`steam -gamepadui`），适合电视、掌机与手机串流。

## 基本流程

1. 启动 Waydeck 无头合成器会话并完成 Moonlight 配对（见[配对与 Moonlight 客户端](/zh-cn/guides/pairing-and-clients/)）。
2. 在 Moonlight 应用列表中选择 **Steam Big Picture**。
3. 登录一次 Steam，之后在 Steam 客户端里为每款游戏设置**启动选项**。

## 让游戏直接启动

部分 Steam 游戏会先打开第三方启动器（EA app、Ubisoft Connect、GOG Galaxy、REDlauncher 等），再启动游戏。这个额外窗口在无头会话中可能抢焦点或盖在游戏前面。建议为该游戏设置启动选项，让 Steam 直接启动游戏本体：

1. 在 Steam 中打开 **库 → 右键游戏 → 属性 → 通用 → 启动选项**。
2. 用 `%command%` 代表游戏命令：
   - `%command%` **之前**的内容会作为环境变量或前缀命令处理；
   - `%command%` **之后**的内容会作为参数传给游戏。
3. 在 `%command%` 后追加游戏自带的跳过启动器参数。例如《赛博朋克 2077》支持：

   ```text
   %command% --launcher-skip
   ```

:::caution[参数因游戏而异]
`--launcher-skip` 只是示例，仅适用于支持该参数的游戏。其他游戏可能使用不同参数，或在游戏设置里提供“跳过启动器”选项。请以游戏官方说明为准，不要照抄其他游戏的参数。如果启动器是 DRM 或反作弊所必需的，不要强行跳过。
:::

如果还需要兼容性环境变量，请写在 `%command%` 之前，例如：

```text
SOME_ENV=1 %command% --launcher-skip
```

其中 `SOME_ENV=1` 请替换为该游戏实际需要的变量。

## 手柄与焦点

- Waydeck 已提供虚拟 Xbox 360 手柄。如果出现按键重复或映射异常，可先在该游戏的 Steam 设置中关闭 **Steam Input**，再重新测试。
- 游戏已打开但没有输入时，先在游戏窗口内点击一次获取焦点。
- 如果启动器窗口始终在最前面，先检查上面的启动选项，而不是先改 Waydeck 参数。

## 何时改用其他场景

- 游戏由 Lutris 管理时，见 [Lutris](/zh-cn/guides/scenarios/lutris/)。
- 需要完整桌面而不是单个启动器时，见[独立 KDE 桌面](/zh-cn/guides/scenarios/kde-desktop/)或[当前桌面串流](/zh-cn/guides/scenarios/current-desktop/)。
- 出现低帧率或游戏线程被分配到小核时，见[sched-ext 调度策略](/zh-cn/troubleshooting/sched-ext/)。
