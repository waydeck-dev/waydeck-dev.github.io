---
title: Troubleshooting
description: Start here for common Waydeck usage issues, permissions, and scheduler-related performance problems.
---

This directory collects practical troubleshooting notes. For a specific setup, also check the corresponding [usage scenario](/guides/scenarios/steam/).

| Topic | When to read it |
| --- | --- |
| [Scenario Usage Pitfalls](/troubleshooting/scenario-pitfalls/) | Launchers, duplicated input, focus, XWayland, desktop capture authorization |
| [Permissions & Ports](/troubleshooting/permissions-and-ports/) | `/dev/uinput`, GPU encode nodes, firewall rules |
| [sched-ext Scheduling](/troubleshooting/sched-ext/) | Low FPS or game threads running on efficiency cores with a custom scheduler |

## Before troubleshooting

1. Confirm the game starts and produces audio on the host desktop before testing it in Waydeck.
2. Refresh the Moonlight app list after installing or changing an app/plugin.
3. If a game opens a third-party launcher first, configure a per-game skip-launcher option in Steam or Lutris.
4. Keep only one layer of gamepad mapping active — Waydeck, Steam Input, or Lutris.
5. Keep the WebUI (`47990`) bound to `127.0.0.1` unless you intentionally expose it on a trusted network.
