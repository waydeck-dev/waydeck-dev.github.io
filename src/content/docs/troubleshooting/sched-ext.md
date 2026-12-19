---
title: sched-ext Scheduling
description: Custom sched-ext policies may treat headless Wayland games as background tasks and put game threads on efficiency cores.
---

## Symptoms

- Game audio is normal, but FPS is much lower than expected or frames stall.
- GPU utilization and power stay low even though the game is the active application.
- Game worker threads are mostly running on efficiency cores (E-cores).
- The same game runs normally when launched from the host desktop, or when the custom scheduler is disabled.

## Why it happens

Waydeck's `--mode compositor` runs games in an isolated headless Wayland session. Some `sched-ext` policies are tuned for interactive desktop responsiveness and infer priority from visible windows or desktop activity. A game with no visible host window may be classified as a background/batch workload, so its threads are placed on efficiency cores. The game then cannot feed the GPU fast enough, and GPU power states may not ramp up.

Waydeck does not modify the kernel scheduler; this is a host policy interaction.

## How to verify

Check the active scheduler:

```bash
cat /sys/kernel/sched_ext/current_sched
```

Check which CPUs the game threads are running on:

```bash
ps -eLo pid,tid,psr,comm | grep -E 'GameThread|steam|wine|lutris'
taskset -pc <pid>
```

Compare FPS and GPU utilization with the custom scheduler disabled or switched to a neutral policy.

## Mitigations

- Switch to a neutral, performance, or gaming-oriented `sched-ext` policy, or temporarily disable `sched-ext` for the Waydeck session.
- Pin the game thread to performance cores with `taskset`. In Steam launch options, keep `%command%`:

  ```text
  taskset -c 0-7 %command% --launcher-skip
  ```

  `0-7` is only an example range for a machine whose performance cores are CPU 0–7. Check your own CPU topology with `lscpu` and adjust the range.
- In Lutris, put the `taskset` prefix in the game's command or arguments field.
- Keep the game window focused inside the headless session and avoid launching it as a background process.
- If a launcher script already sets CPU affinity, make sure it is not overriding your `taskset` setting.
