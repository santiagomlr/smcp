# SMCP promo video (simulation)

- `smcp-demo.mp4`: 54 seconds, 1920x1080, 30 fps, no audio. For the Reddit and LinkedIn launch.
- `smcp-demo.gif`: 720 px wide, 8 fps, about 2.5 MB. For the README.

Everything on screen is a simulation with made-up data (Cliente Demo, Proveedor Ejemplo S.A., order #0000-DEMO). A "Simulación · datos ficticios" badge stays on screen the whole time. The chat window is a generic assistant, not any vendor's interface.

## Rebuild

The video is drawn from `source/promo.html`, a page that renders any moment with `render(t)`. Open it with `?play` to watch it live in a browser. To export:

```sh
node docs/video/source/render.mjs           # writes smcp-demo.mp4 and smcp-demo.gif
node docs/video/source/render.mjs --stills  # a few PNG stills in /tmp to check
```

It needs Playwright with Chromium and ffmpeg; nothing else, no network and no keys. Text and timings live in the `CHATS` object near the top of the script in `promo.html`.
