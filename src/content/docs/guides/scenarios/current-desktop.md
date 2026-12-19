---
title: Current Desktop Streaming
description: Stream the desktop you are already using via the built-in Desktop app or the standalone waydeck-desktop process.
---

Current desktop streaming captures an existing graphical session instead of creating a new headless one. Waydeck offers two forms:

- **Built-in `Desktop` app** in `--mode compositor`: recommended when Waydeck is already running as a service. Already-paired Moonlight devices do not need to pair again; selecting `Desktop` switches the current session to screen capture.
- **Standalone `waydeck-desktop`**: a separate process that captures the current desktop without starting the headless compositor. It uses its own port family (default `48989`, WebUI `48990`) and config directory `~/.config/waydeck-desktop`.

## Requirements

- A running graphical session with `xdg-desktop-portal` ScreenCast support and PipeWire.
- Permission to grant screen sharing on the host for the first connection.
- `/dev/uinput` access for injecting keyboard and mouse into the captured desktop.

## Built-in Desktop app

1. Start the Waydeck compositor service and pair Moonlight.
2. Refresh the Moonlight app list and select **Desktop**.
3. On the host, approve the ScreenCast dialog and choose the display to stream. The portal token is stored for later reconnects.

During the session, Waydeck captures the default output monitor for audio and injects input through `/dev/uinput`. When the session ends, the isolated `waydeck-sink` is restored.

## Standalone waydeck-desktop

Run it from the graphical user session:

```bash
waydeck-desktop
```

Common options:

```bash
waydeck-desktop --audio monitor --codec hevc --fps 60 --bitrate-kbps 20000
```

See the `waydeck-desktop` documentation in the main repository for the full option list and the systemd user service template.

## Notes

- Only SDR desktop capture is supported; HDR desktop capture is not implemented.
- Capturing a desktop adds one more compositing and ScreenCast step, so it has more latency than direct headless game streaming. For games, prefer [Steam](/guides/scenarios/steam/) or [Lutris](/guides/scenarios/lutris/).
- The captured desktop and the remote client share the same keyboard and mouse through input injection. Avoid operating the host at the same time.
- Changing the display resolution or hot-plugging a monitor can trigger a PipeWire renegotiation; reconnect the session if the picture freezes.
- For a separate isolated desktop instead of the current one, see [Standalone KDE Desktop](/guides/scenarios/kde-desktop/).
