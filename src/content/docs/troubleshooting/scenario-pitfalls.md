---
title: Scenario Usage Pitfalls
description: Common day-to-day issues when streaming Steam, Lutris, a nested KDE desktop, or the current desktop.
---

## A launcher opens before the game

Configure the game itself to skip the third-party launcher. In Steam, use per-game **Launch Options**; in Lutris, use the game's **Game options**. The flag is game-specific. If the launcher is required for DRM or anti-cheat, do not bypass it.

## Input is duplicated or buttons are mapped twice

Waydeck exposes a virtual Xbox 360 controller. If Steam Input or Lutris also remaps gamepads, disable the extra mapping layer for that game and retest.

## The game has no input or the launcher stays in front

Click inside the game window once to give it focus. If a launcher window remains on top, go back to the launch options and make the game start directly.

## X11 games do not open

Install `xorg-xwayland`. X11 games and launchers run through XWayland inside the headless Wayland session.

## Desktop capture asks for authorization

The first ScreenCast connection must be approved on the host. Pick the display you want to stream; the portal token is stored for later reconnects. Desktop capture is SDR-only and shares keyboard/mouse with the host.

## Low FPS with a custom CPU scheduler

Headless games can be misclassified as background tasks by some `sched-ext` policies and pushed to efficiency cores. See [sched-ext Scheduling](/troubleshooting/sched-ext/) for verification and mitigation.

## WebUI is not reachable

The WebUI listens on `127.0.0.1:47990` by default. Do not expose it to an untrusted network. If you need remote access, use a trusted tunnel rather than binding it to all interfaces.
