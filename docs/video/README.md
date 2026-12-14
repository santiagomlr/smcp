# SMCP promo video (simulation)

| File | Language | Length | Use |
|---|---|---|---|
| `smcp-demo-en.mp4` | English | 41.5 s, 1920x1080, 30 fps, no audio | Product Hunt, Reddit, LinkedIn |
| `smcp-demo-en.gif` | English | 720 px, 8 fps, about 2.5 MB | Top of the README |
| `smcp-demo.mp4` | Spanish | 54 s, 1920x1080, 30 fps, no audio | First cut, kept as it was |
| `smcp-demo.gif` | Spanish | 720 px, 8 fps, about 2.5 MB | First cut, kept as it was |

Everything on screen is a simulation with made-up data (Demo Client, Example Supplier Inc., order #0000-DEMO). A "Simulation · fictional data" badge stays on screen the whole time. The chat window is a generic assistant, not any vendor's interface.

The Spanish files were rendered from the first version of the source (commit 5066b24). The current source has the faster pace (10.5 s per scene) and the closing with the repository URL; rendering Spanish from it now would give a 41.5 s Spanish cut and overwrite those files.

## Rebuild

The video is drawn from `source/promo.html`, a page that renders any moment with `render(t)`. Open it with `?lang=en&play` to watch it live in a browser. To export:

```sh
node docs/video/source/render.mjs --lang en           # writes smcp-demo-en.mp4 and smcp-demo-en.gif
node docs/video/source/render.mjs --lang en --stills  # a few PNG stills in /tmp to check
```

It needs Playwright with Chromium and ffmpeg; nothing else, no network and no keys. Every word on screen is in the `STR` object of `promo.html`, one block per language; timings are in `TIMING`.

Changes under `docs/` don't trigger a release (`release.yml` ignores `docs/**`).
