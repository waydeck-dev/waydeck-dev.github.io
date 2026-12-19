---
title: Lutris
description: Stream Lutris-managed games from a headless Waydeck session, including Wine/Proton runners and direct game launch.
---

Lutris is one of the default launcher entries in `~/.config/waydeck/apps.toml`. It is the preferred scenario for games that need a Wine/Proton prefix or that are managed outside Steam.

## Requirements

- Install `lutris` and the Wine/Proton runner used by your games.
- Install `xorg-xwayland` for X11 games and launchers. Lutris windows run through XWayland inside the headless Wayland session.
- Keep your Lutris prefixes and game saves under `$HOME`; Waydeck shares the same home directory with the launcher.

## Basic flow

1. Start the Waydeck compositor session and pair Moonlight.
2. Select **Lutris** in the Moonlight app list.
3. Sign in to any store/backend that Lutris needs, then launch the game from the Lutris library.

## Launch the game directly

Lutris can store per-game runner settings and arguments. If a game opens a store launcher first, adjust the game entry in Lutris rather than in Waydeck:

- Open the game's **Configure** dialog in Lutris.
- Under **Game options**, point the executable to the game binary when the game supports direct launch.
- If the game provides a skip-launcher flag, add it to the game arguments. The flag is game-specific; check the game's own documentation.
- Avoid chaining multiple launchers (for example Lutris → Steam → third-party launcher) unless the game requires it.

:::tip[Keep one layer of gamepad mapping]
Waydeck exposes a virtual Xbox 360 controller. If input is duplicated or buttons are mapped twice, disable gamepad remapping in the specific Lutris game profile and retest instead of changing Waydeck globally.
:::

## Common checks

- A blank window usually means the Wine prefix is incomplete. Test the game in Lutris on the host desktop first.
- If the cursor cannot leave the Lutris window, check that XWayland is installed and that the game window has focus.
- If audio is missing, confirm the game is producing audio in Lutris on the host; Waydeck captures the isolated session's PipeWire sink.
- For low FPS or unexpected efficiency-core usage, see [sched-ext Scheduling](/troubleshooting/sched-ext/).

## When to use another scenario

- For Steam-managed games, see [Steam](/guides/scenarios/steam/).
- For a full desktop workflow, see [Standalone KDE Desktop](/guides/scenarios/kde-desktop/) or [Current Desktop Streaming](/guides/scenarios/current-desktop/).
