---
title: sched-ext 调度策略
description: 自定义 sched-ext 策略可能把无头 Wayland 游戏当作后台任务，并把游戏线程分配到小核。
---

## 现象

- 游戏声音正常，但帧率明显低于预期或画面出现卡顿。
- 游戏明明是前台应用，GPU 利用率和功耗却一直偏低。
- 游戏工作线程大多跑在能效核（小核）上。
- 同一个游戏从宿主机桌面启动正常，或禁用自定义调度器后恢复正常。

## 原因

Waydeck 的 `--mode compositor` 会在隔离的无头 Wayland 会话中运行游戏。部分 `sched-ext` 策略偏向桌面交互响应，会根据可见窗口或桌面活动判断进程优先级。没有宿主机可见窗口的游戏可能被判定为后台/批处理任务，线程被分配到小核，导致喂给 GPU 的速度不足，GPU 也无法升频。

Waydeck 不会修改内核调度器，这是宿主机调度策略与无头会话之间的相互影响。

## 如何确认

查看当前调度器：

```bash
cat /sys/kernel/sched_ext/current_sched
```

查看游戏线程运行在哪些 CPU 上：

```bash
ps -eLo pid,tid,psr,comm | grep -E 'GameThread|steam|wine|lutris'
taskset -pc <pid>
```

对比禁用自定义调度器或切换到中性策略后的帧率与 GPU 利用率。

## 处理方式

- 切换到中性、性能或游戏向的 `sched-ext` 策略，或在 Waydeck 会话期间临时禁用 `sched-ext`。
- 用 `taskset` 把游戏线程绑到性能核。在 Steam 启动选项中保留 `%command%`：

  ```text
  taskset -c 0-7 %command% --launcher-skip
  ```

  `0-7` 只是示例，适用于性能核为 CPU 0–7 的机器。请用 `lscpu` 查看自己的 CPU 拓扑后调整范围。
- 在 Lutris 中，把 `taskset` 前缀写入游戏的命令或参数字段。
- 让游戏窗口在无头会话内保持焦点，不要以后台进程方式启动。
- 如果启动脚本已经设置 CPU 亲和力，确认它没有覆盖你的 `taskset` 设置。
