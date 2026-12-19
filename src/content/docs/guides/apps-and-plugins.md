---
title: Apps, Plugins & Box Art
description: Configure launchers in apps.toml, install desktop plugins, and customize Moonlight box art.
---

## App Catalog (`~/.config/waydeck/apps.toml`)

`waydeck` reads your application catalog from `~/.config/waydeck/apps.toml` and supports hot-reloading without restarting active streams.

You can manage apps from the **Apps** tab in the WebUI or inspect them from the CLI:

```bash
waydeck-server list-apps
```

## Plugin System

Desktop environments and standalone session launchers (such as nested KDE Plasma via `waydeck-plugin-kde`) are packaged as Waydeck plugins. See [Standalone KDE Desktop](/guides/scenarios/kde-desktop/) for installation and usage.

- **WebUI**: Open the **Plugins** tab to browse the online registry, install/uninstall plugins, and launch them directly.
- **CLI**:
  ```bash
  waydeck-server list-plugins
  ```

## Custom Box Art & Cache Busting

When `librsvg` (`rsvg-convert`) is installed, `waydeck` automatically generates SVG/PNG box-art covers with embedded system logos (Steam, Lutris, KDE, etc.) or custom cover images and descriptions configured per app/plugin. Cover asset hashes are folded into the numeric Moonlight app ID so client box-art caches refresh automatically when a cover changes.
