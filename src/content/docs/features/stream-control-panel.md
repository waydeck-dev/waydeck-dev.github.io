---
title: In-Stream Control Panel (OSD)
description: Open an in-stream control panel during a stream to switch strategy and resolution, use a virtual keyboard, and check live stats — client-agnostic, without leaving the game.
---

If the stream feels choppy, the bitrate looks too high or too low, or there is no keyboard at hand, there is no need to leave the game or open WebUI. Tap the floating button on the edge of the screen and the **Waydeck stream control panel** opens right over the picture: switch streaming strategy, change resolution, open a virtual keyboard, and check bitrate, latency, frame rate, and network quality on the spot.

The panel is **drawn directly into the streamed video**, and its controls use the existing streaming input path. That means a stock Moonlight client on a phone, tablet, desktop, or TV shows and does exactly the same thing — no plugin, no modified client.

![Waydeck stream control side panel open over a game: full-height panel on the right, green floating button docked on the right screen edge](../../../assets/demo-osd-control-panel.jpg)

_Figure 1: The "Waydeck 串流控制" panel opened in-game (right), with the half-hidden green floating button on the right screen edge._

## Form

Most of the time it is just a small circular button tucked against the edge of the screen. Tap it and it expands into the control panel.

### Finding and opening it

- Once your stream starts, look at the **middle of the right screen edge**: a green circular button with a sliders icon, with only its left half peeking out. It stays collapsed against the edge, half-transparent, so it barely gets in the way.
- **Tap the button** and it slides fully into view while opening the "Waydeck 串流控制" panel. The panel is full screen height, sits on the same side as the button (right by default), covers about two fifths of the screen width, and leaves the rest of the game visible.
- If that spot is not convenient, **press and drag the button** wherever you like. Release it near any screen edge and it snaps back to that edge in its half-hidden state; release it in the middle of the picture and it stays fully visible there.
- On a touch screen you can tap and drag directly with your finger. If the game has locked the mouse pointer (for example in a first-person view), moving the in-picture pointer onto the button brings up a cursor so you can still click it.

### What is in the panel

From top to bottom:

1. **Title** `Waydeck 串流控制`, with a "tap an empty area to collapse" hint on the right.
2. **Stream strategy**: `画质优先` (quality), `均衡` (balanced), and `流畅优先` (smooth) buttons.
3. **Resolution**: `原生` (native), `1080p`, `860p`, and `720p` buttons.
4. **Open virtual keyboard**: tapping this row switches to the on-screen keyboard at the bottom of the screen.
5. **Top compact info**: a toggle showing "enabled / disabled" next to it.
6. **Live status**: realtime bitrate, resolution, refresh rate, latency, and network quality.

The active strategy and resolution are highlighted in green, so you can tell at a glance which presets are in use. The panel uses a pale white-green surface with dark-green text and clear buttons and dividers, keeping it readable even at modest bitrates.

![Close-up of the stream control panel: strategy and resolution options, virtual keyboard entry, top compact info toggle, and live stats](../../../assets/osd-panel-detail.jpg)

_Figure 2: Close-up of the panel; the live status list at the bottom refreshes about four times a second._

### How to use it

**Switching stream strategy**

Tap `画质优先`, `均衡`, or `流畅优先` and the highlight moves immediately. The current stream starts encoding with the new strategy right away — no need to restart the game or reconnect. Choose `画质优先` if the picture looks soft, `流畅优先` if the network is unstable or stutters, and leave it on `均衡` for everyday play.

**Changing resolution**

Tap `原生`, `1080p`, `860p`, or `720p`, and the server restarts encoding at the new preset; the picture flickers briefly and comes back. This changes the **streamed output clarity**, not the game's own graphics settings. Drop down a step when bandwidth is tight, or pick `原生` when you want text and fine detail sharp. The next new stream starts from your configured default again.

**Opening the virtual keyboard**

Tap "打开虚拟键盘 ›" and the panel is replaced by a centered QWERTY keyboard about nine tenths of the screen width. The number row and letter rows are there, along with `Esc`, `Tab`, `Shift`, `Backspace`, `Enter`, `Space`, and common punctuation:

- Tapping a key sends one press-and-release to the focused game window; held keys highlight.
- Tap `Shift` for capitals and shifted symbols (`!`, `@`, `?`, etc.); tap it again to switch back.
- The panel and the keyboard cannot be open together — opening the keyboard collapses the panel. The physical keyboard keeps working as usual while the on-screen keyboard is closed.

**Turning on top compact info**

Turn on the "顶部精简信息" toggle and its label changes to "已开启". Collapse the panel and a single translucent line stays centered at the **very top of the screen**, showing bitrate, latency, frame rate, and network status, for example:

```text
码率 2.5/4 Mbps · 延迟 8 ms · 帧率 118 FPS · 网络 良好
```

It is display-only and never intercepts mouse or touch input. While the panel is open, the line steps aside so it does not cover the panel; it can stay visible together with the virtual keyboard. The toggle is remembered for as long as the server process runs, including across new streams; it resets to off after a service restart.

**Reading live status**

The live status section refreshes about four times a second:

- **Realtime bitrate**: actual total egress / the cap requested by this client, e.g. `2.5 / 4 Mbps`. The total already includes video, loss-recovery parity, and audio, and stays within the cap.
- **Resolution**: current encoded output size, e.g. `2556 × 1178`.
- **Refresh rate**: target refresh rate plus recently measured delivered frames, e.g. `120 Hz · 实测 118.5 fps`.
- **Latency**: time on the server from frame arrival to encoding and sending, e.g. `8.0 ms`; it does not include network transfer or client decode/display.
- **Network quality**: `优秀` (excellent), `良好` (good), `一般` (fair), or `较差` (poor), with the packet-loss count over the last 3 seconds, e.g. `良好 · 丢包 0 次/3s`.

### Collapsing it

- Tap **anywhere outside** the panel or keyboard and it disappears at once. That tap is consumed by the collapse and does not reach the game underneath.
- You can also **tap the floating button again** to collapse it.
- After collapsing, the button returns to its half-hidden edge state (or stays wherever you dragged it); if top compact info is on, it remains at the top of the screen.

## Function

In one sentence: **the two or three options you use most on WebUI's Tuning tab, moved right into the game picture**.

- **Tune on the spot**: no quitting the game, no switching to a phone or browser, no waiting for the session to re-establish — the change applies on tap. Stream strategy and resolution are the same settings as WebUI's Tuning tab and MCP `set_stream_config`; changing either one updates the other.
- **No extra bitrate**: opening the panel never temporarily raises the bitrate or forces an extra keyframe. UI text uses bold glyphs on solid backgrounds so it stays readable at low bitrate.
- **Type without a keyboard**: with only a gamepad or a touch screen, use the virtual keyboard to type account names, character names, or chat in a launcher, startup screen, or console, and to get through confirmations that require a key press.
- **Watch metrics while playing**: turn on top compact info and collapse the panel to leave a single line at the top. When stuttering or frame drops happen, you can tell at a glance whether it is low bitrate, packet loss, or the server producing frames slowly.

## How it works

### Why the UI lives inside the video

The Moonlight protocol carries video, audio, input, and peripheral feedback. It has no channel for custom client UI and no way for the server to push floating widgets to the client. Any button or panel that should appear during a stream therefore has to be **drawn into the video frames by the server**:

- The panel is encoded and sent together with the game picture, so every device sees the exact same image.
- Tapping, dragging, and virtual-keyboard presses travel over the existing streaming input path and are intercepted and handled by the server first — no client changes needed.
- The UI shares the game's resolution scaling and color pipeline, so button proportions and colors stay consistent after resolution changes or with HDR enabled.

```text
Moonlight client (mouse / touch / gamepad / physical keyboard / video)
        │ input ◀──────────────────────────── video + audio
        ▼
  waydeck-core server
  ┌──────────────────────────────────────────────────────────────┐
  │ 1. Compositor intercepts input first                          │
  │    Pointer / key events are tested against the OSD first      │
  │      ├─ on the OSD → handled by OSD, not sent to the game     │
  │      └─ not on the OSD → forwarded to the game as usual       │
  │                     │                                         │
  │                     ▼                                         │
  │ 2. OSD state machine + layout (osd/mod.rs, layout.rs)          │
  │    dock / drag / panel / keyboard / hover / HUD and hit areas  │
  │                     │                                         │
  │                     ▼                                         │
  │ 3. CPU 2D rendering (osd/render.rs)                            │
  │    tiny-skia + ab_glyph → premultiplied RGBA8 transparent canvas│
  │    redraws only on state/stats change; emits only changed rects│
  │                     │                                         │
  │                     ▼                                         │
  │ 4. Vulkan encoder compositing (bgra_to_nv12.comp)              │
  │    premultiplied-alpha blend after CSC, before software cursor │
  │    dirty upload in the same command buffer → HEVC / H.264      │
  └──────────────────────────────────────────────────────────────┘
        │ video frames
        ▼
  Moonlight client display
```

### How input is routed

- The compositor's input entry `handle_input` runs the OSD hit test first: pointer motion, clicks, and wheel events check whether they land on the button, panel, or keyboard. **Clicks consumed by the OSD are never forwarded to the game.**
- When the game locks the pointer (relative pointer mode), the OSD still tracks its own virtual pointer position. Moving that pointer onto the floating button temporarily shows the software cursor and highlights the button, and clicks then go to the OSD. While the panel is open, pointer movement and clicks are withheld from the game and resume after it closes.
- The virtual keyboard bypasses normal input forwarding and injects raw press-and-release events into the virtual keyboard device, reusing the existing keycode mapping and press-state deduplication.
- When the output resolution changes (for example after switching a resolution preset), the OSD recalculates its canvas and the button's dock position.

### How the picture is overlaid

- The code lives in `crates/waydeck-server/src/osd/`:
  - `mod.rs`: state machine (docked / free / dragging / panel / keyboard / hover), input routing, pending key injections, pending config changes, latest stats, and dirty-rect cache.
  - `layout.rs`: positions, proportional scaling, and hit areas for the panel, virtual keyboard, and top HUD.
  - `render.rs`: 2D drawing on the CPU with `tiny-skia` and `ab_glyph`, producing a premultiplied RGBA8 transparent canvas matching the output resolution. It prefers Noto Sans CJK Bold / DejaVu Sans Bold from the system, falls back to regular weight, then to graphic/ASCII placeholders if no font is found — never crashing.
  - `keyboard.rs`: on-screen keyboard layout, evdev keycodes, Shift mapping, and key hit areas.
- The canvas is redrawn only when state or stats change, and only the changed rectangles are uploaded to the encoder. The Vulkan encoder keeps a full-screen RGBA8 overlay texture and a staging buffer, uploading and transitioning layout in the same command buffer as encoding. Unchanged frames trigger no uploads, so **there is no extra overhead**.
- The `bgra_to_nv12.comp` shader samples the overlay with normalized coordinates and blends premultiplied alpha after color-space conversion of the source frame and before the software cursor. The overlay shares the game's aspect ratio, so it lines up with resolution presets and aspect-fit scaling.
- For HDR10 PQ output, UI brightness is linearly scaled to the 203-nit SDR white ceiling (`SDR_WHITE_PQ ≈ 0.58`, matching the software cursor), preserving text contrast while keeping a white panel from glaring next to HDR highlights. Text alpha follows the premultiplied invariant (`alpha = ca × 255 × a`) and is covered by a unit test.

### What happens after a tap

- **The same path as WebUI and MCP**: strategy, resolution, and HUD toggle actions are drained at the start of each frame by the session loop and converted into the exact same `WebCommand::UpdateConfig(TuningConfigPatch)` path used by WebUI and MCP, so encoder rebuilds, ABR switches, and Moonlight packet pacing behave identically.
- **Stats come from one owner**: every 250 ms the session loop refreshes strategy, resolution, output size, target/measured FPS, measured bitrate (video send bytes + FEC + estimated audio), host pipeline latency, and the network-quality grade computed from 3-second packet-loss events and bitrate fallback. The same data feeds WebUI's header and history charts; the top HUD reuses it.
- **Bitrate budget**: the client-requested `configuredBitrateKbps` (falling back to `maximumBitrateKbps`) is treated as the total cap for video + FEC + audio + protocol overhead. `plan_moonlight_budget` derives the video encode target from target FPS, Moonlight packet size, and per-frame data/parity packet counts, disabling FEC for the session when the packet budget is too tight. Opening the panel therefore no longer changes the encode target or exceeds the client cap.
- **Low bitrate and static scenes**: bold glyphs, opaque solid surfaces, and thick high-contrast outlines resist quantization; OSD-triggered repaints are throttled to about 16 ms so dragging stays close to per-frame even over a static game scene.

### Design trade-offs

- No dual video streams merged by the server and no per-CTU QP maps (ROI): stock Moonlight has a single video channel, `hevc_vulkan` exposes no per-CTU QP hook, and a custom Vulkan encoder is not worth the cost. Readability is delivered within the single stream through UI-side anti-quantization and the bitrate budget.
- No client plugins and no Moonlight protocol changes; no IME candidates and no pinch-to-zoom gestures.

## Compatibility

| Aspect | Support | Notes |
| --- | --- | --- |
| **Clients** | All stock Moonlight clients and compatible implementations | macOS, Windows, Linux, iOS, Android, and TV work unmodified with identical visuals and interaction; no client UI channel needed |
| **Input devices** | Mouse, touch, gamepad, physical keyboard | Gamepads are usually mapped to the pointer by the client; touch can tap and drag directly; the physical keyboard passes through to the game |
| **Pointer-locked games** | Supported | The OSD tracks its own virtual pointer, shows the software cursor when hovering the button, and takes over clicks |
| **Encoder backend** | **Vulkan encoder** (default `hevc_vulkan` / `h264_vulkan`) | The `--encoder vaapi` fallback **does not composite the panel**: streaming still works, but the panel is not visible and cannot be used (adjust via WebUI or MCP instead) |
| **Color modes** | SDR and HDR10 PQ | HDR10 caps UI brightness at 203 nits for comfortable contrast; both SDR and HDR paths are verified with real encoding and FFmpeg decoding |
| **Resolutions** | Adapts to the negotiated native resolution | Panel width is 2/5 of screen width and keyboard width is 90%; text and controls scale proportionally and clamp by height on extreme aspect ratios |
| **Session scope** | Enabled by default for real streaming sessions | Not enabled in MCP debug sessions (`enable_osd = false`); disable globally with `--no-osd` (e.g. `waydeck-core run --mode compositor --no-osd`) |
| **HUD toggle state** | Persists across sessions in the same server process | Resets to off after a service restart; a new stream only resets the panel and button |
| **UI language** | Simplified Chinese | Labels and stat names are currently Chinese; the virtual keyboard is English QWERTY plus digits and symbols |
| **Virtual keyboard limits** | No IME candidates | `Shift` is a one-shot layer toggle; the physical keyboard is unaffected |
| **Latency metric** | Server-side processing latency | Frame commit → encoded and sent; excludes network round-trip and client decode/display (the Moonlight protocol has no return channel for server telemetry) |
| **Static scenes** | Depends on real frame submission | If the app is completely idle and does not respond to `wl_surface.frame`, OSD redraws may wait for the next real frame submission |

:::note
The panel requires the **Vulkan encoder backend**. If your system can only use the VAAPI fallback, the panel will not appear; use WebUI (`http://127.0.0.1:47990/`) or MCP to adjust streaming parameters instead.
:::
