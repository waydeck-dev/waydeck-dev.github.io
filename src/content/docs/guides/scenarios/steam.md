---
title: Steam
description: Stream Steam Big Picture in a headless Wayland session and launch games directly without third-party launchers.
---

Steam is one of the default launcher entries in `~/.config/waydeck/apps.toml`. It starts Steam in Big Picture mode (`steam -gamepadui`), which is the recommended layout for TV, handheld, and phone streaming.

## Basic flow

1. Start the Waydeck compositor session and pair Moonlight (see [Pairing & Moonlight Clients](/guides/pairing-and-clients/)).
2. Select **Steam Big Picture** in the Moonlight app list.
3. Sign in once, then configure each game's **Launch Options** from the Steam client.

## Launch games directly

Some Steam games start a third-party launcher (EA app, Ubisoft Connect, GOG Galaxy, REDlauncher, etc.) before the game itself. That extra window can steal focus or stay on top of the game in a headless session. Configure a per-game launch option so Steam starts the game executable directly:

1. In Steam, open **Library → right-click the game → Properties → General → Launch Options**.
2. Use `%command%` as the placeholder for the game command:
   - Text **before** `%command%` is treated as environment variables or a prefix command.
   - Text **after** `%command%` is passed to the game as arguments.
3. Append the game's own skip-launcher flag after `%command%`. For example, *Cyberpunk 2077* supports:

   ```text
   %command% --launcher-skip
   ```

:::caution[Flags are game-specific]
`--launcher-skip` is only an example for games that support it. Other games may use a different flag or a built-in "Skip launcher" checkbox. Check the game's official documentation and do not copy flags from another game. If the launcher is required for DRM or anti-cheat, do not bypass it.
:::

If you also need a compatibility environment variable, put it before `%command%`, for example:

```text
SOME_ENV=1 %command% --launcher-skip
```

Replace `SOME_ENV=1` with the variable actually required by that game.

## Gamepad and focus

- Waydeck already exposes a virtual Xbox 360 controller. If buttons are doubled or mapping is wrong, disable **Steam Input** for that game and retest.
- If the game opens but has no input, click inside the game window once to give it focus.
- If a launcher window stays in front, recheck the launch option above before changing Waydeck settings.

## When to use another scenario

- For games managed by Lutris, see [Lutris](/guides/scenarios/lutris/).
- For a full desktop instead of a single launcher, see [Standalone KDE Desktop](/guides/scenarios/kde-desktop/) or [Current Desktop Streaming](/guides/scenarios/current-desktop/).
- For low FPS or threads running on efficiency cores, see [sched-ext Scheduling](/troubleshooting/sched-ext/).
