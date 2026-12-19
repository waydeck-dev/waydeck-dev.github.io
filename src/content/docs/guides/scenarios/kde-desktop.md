---
title: Standalone KDE Desktop
description: Run an isolated nested KDE Plasma desktop inside Waydeck's headless Wayland session.
---

The standalone KDE desktop is a Waydeck plugin that starts a nested `kwin_wayland + plasmashell` session inside the headless compositor. It is a separate, isolated desktop — not a capture of the host desktop.

## Requirements

- `kwin_wayland` and `plasmashell` (KDE Plasma 6)
- `bubblewrap` (`bwrap`)
- `dbus-run-session` (from `dbus`)

## Install and enable

From the [`waydeck-plugin-kde`](https://github.com/waydeck-dev/waydeck-plugin-kde) repository:

```bash
make install-user
```

This installs the plugin to `~/.local/share/waydeck/plugins/kde-desktop/`. Then open the Waydeck WebUI at `http://127.0.0.1:47990/`, go to the **Plugins** tab, and click **Rescan plugins**. The app list in Moonlight hot-reloads without restarting Waydeck.

Select **KDE Plasma Desktop** in Moonlight to start the session.

## What is isolated and what is shared

- KDE configuration (`kwinrc`, `plasmashellrc`, desktop applets, `kdeglobals`, etc.) is stored under `$WAYDECK_PLUGIN_STATE_DIR`; your host KDE desktop configuration is untouched.
- `$HOME`, Steam, Lutris, Wine/Proton prefixes, and game saves are shared with the host user.
- The nested desktop automatically follows the current Moonlight session resolution.
- Single-plane compositing is forced to avoid flicker during zero-copy streaming.

## When to use it

Use this scenario when you need a desktop workflow — file manager, browser, system settings, or games that expect a full desktop — without touching the host desktop.

For pure gaming, launching [Steam](/guides/scenarios/steam/) or [Lutris](/guides/scenarios/lutris/) directly is more efficient because it avoids the extra nested compositor. If you want to stream the desktop you are already using, see [Current Desktop Streaming](/guides/scenarios/current-desktop/).

## Notes

- First launch can take longer while KDE initializes inside the isolated session.
- Keep the game window focused in the nested desktop; a launcher window left in front will be streamed too.
- If the KDE session shows flicker or freezes, check that the plugin environment variables are intact before changing Waydeck encoding settings.
- For low FPS related to custom CPU schedulers, see [sched-ext Scheduling](/troubleshooting/sched-ext/).
