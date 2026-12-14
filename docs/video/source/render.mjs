// Renders promo.html to docs/video/smcp-demo.mp4 and docs/video/smcp-demo.gif.
// Needs Playwright (with Chromium) and ffmpeg. No network, no keys.
//   node docs/video/source/render.mjs --lang en           -> smcp-demo-en.mp4 + smcp-demo-en.gif
//   node docs/video/source/render.mjs --lang en --stills  -> a few PNG stills in /tmp for checking
// Without --lang it renders Spanish to smcp-demo.mp4 / .gif.
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

// Playwright is not a project dependency: load a globally installed copy.
const { chromium } = createRequire(import.meta.url)("playwright");
const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, "..");
const FPS = 30;
const li = process.argv.indexOf("--lang");
const lang = li > 0 ? process.argv[li + 1] : "es";
const suffix = lang === "es" ? "" : `-${lang}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto(pathToFileURL(path.join(here, "promo.html")).href + `?lang=${lang}`);
await page.evaluate(() => document.fonts.ready);
const duration = await page.evaluate(() => window.DURATION);

if (process.argv.includes("--stills")) {
  for (const t of [2, 4, 7, 10, 13, 17, 20, 23, 27, 30, 33, 35, 38, 41]) {
    await page.evaluate(x => window.render(x), t);
    await page.screenshot({ path: `/tmp/still${suffix}-${String(t).padStart(2, "0")}.png` });
  }
  await browser.close();
  process.exit(0);
}

function run(args, stdin) {
  return new Promise((resolve, reject) => {
    const p = spawn("ffmpeg", args, { stdio: [stdin ? "pipe" : "ignore", "inherit", "inherit"] });
    p.on("exit", code => (code === 0 ? resolve() : reject(new Error("ffmpeg " + code))));
    if (stdin) stdin(p.stdin);
  });
}

const mp4 = path.join(out, `smcp-demo${suffix}.mp4`);
const frames = Math.round(duration * FPS);
await run(
  ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-",
   "-c:v", "libx264", "-preset", "slow", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", mp4],
  async stdin => {
    for (let i = 0; i < frames; i++) {
      await page.evaluate(x => window.render(x), i / FPS);
      const buf = await page.screenshot({ type: "jpeg", quality: 95 });
      if (!stdin.write(buf)) await new Promise(r => stdin.once("drain", r));
      if (i % 150 === 0) process.stdout.write(`frame ${i}/${frames}\n`);
    }
    stdin.end();
  },
);
await browser.close();

// Light GIF for the README: smaller, fewer frames, one shared palette.
const gif = path.join(out, `smcp-demo${suffix}.gif`);
const vf = "fps=8,scale=720:-1:flags=lanczos";
await run(["-y", "-loglevel", "error", "-i", mp4, "-vf",
  `${vf},split[a][b];[a]palettegen=max_colors=128:stats_mode=full[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle`, gif]);
console.log("done:", mp4, gif);
