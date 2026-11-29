// Renders the studio share images: node scripts/og-studio.mjs (macOS, Google Chrome installed).
// Networks cache images by URL: after changing the design, bump V here and in src/lib/metadata.ts.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp from "sharp";

// Keep the copy in the upper 80%: X prints the page title over the bottom of the image.
const V = "v1";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const copy = {
  es: ["Pequeñas apps.", "Grandes posibilidades."],
  en: ["Small apps.", "Big possibilities."],
};
const data = (path, type) => `data:${type};base64,${readFileSync(resolve(path)).toString("base64")}`;
const font = (w) => data(`src/lib/fonts/files/funnel-display-latin-${w}-normal.woff2`, "font/woff2");
const shot = (path, type, style) => `<img class="phone" style="${style}" src="${data(`public/apps/${path}`, type)}">`;

const html = ([a, b]) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:F;font-weight:500;src:url(${font(500)})}
@font-face{font-family:F;font-weight:700;src:url(${font(700)})}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;position:relative;color:#131217;font-family:F;background:#eeede9;background-size:96px 48px;
 background-image:linear-gradient(90deg,#3d2a9412 1px,transparent 1px),linear-gradient(#3d2a9412 1px,transparent 1px)}
.panel{position:absolute;left:660px;top:0;width:540px;height:630px;background:#3d2a94}
.brand{position:absolute;left:64px;top:72px;display:flex;align-items:center;gap:26px;font:700 64px F;letter-spacing:-.03em}
.brand svg{width:132px;height:132px;color:#3d2a94}
h1{position:absolute;left:64px;top:282px;width:580px;font:700 68px/1.02 F;letter-spacing:-.035em}
h1 span{display:block;color:#4a4852}
.phone{position:absolute;width:218px;height:474px;object-fit:cover;object-position:top;border:8px solid #131217;border-radius:36px;background:#131217;box-shadow:0 18px 40px #0007}
</style><body><div class="panel"></div>
<div class="brand"><svg viewBox="4 5 24 23"><path d="M5 27V6l7 6h8l7-6v21z" fill="currentColor"/><path d="M11 18h3v2h-3zM18 18h3v2h-3z" fill="#eeede9"/></svg>Nekodojo</div>
<h1>${a}<span>${b}</span></h1>
${shot("animequote/quotes_app.png", "image/png", "left:690px;top:140px;transform:rotate(-7deg);border:0;background:none;box-shadow:none;object-fit:contain;filter:drop-shadow(0 14px 24px #0007);width:224px")}
${shot("apruebasucamec/home.webp", "image/webp", "left:956px;top:140px;transform:rotate(7deg)")}
${shot("mtcquiz/home.webp", "image/webp", "left:822px;top:72px;width:226px;height:490px")}
</body>`;

mkdirSync("public/og", { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "og-"));
try {
  for (const [locale, lines] of Object.entries(copy)) {
    const page = join(tmp, `${locale}.html`);
    const png = join(tmp, `${locale}.png`);
    writeFileSync(page, html(lines));
    execFileSync(CHROME, ["--headless=new", "--hide-scrollbars", "--window-size=1200,630", "--force-device-scale-factor=2", `--user-data-dir=${join(tmp, "p")}`, `--screenshot=${png}`, `file://${page}`], { stdio: "ignore", timeout: 60000 });
    const out = `public/og/nekodojo-${locale}-${V}.jpg`;
    const { width, height, size } = await sharp(png).resize(1200, 630).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(out);
    console.log(out, `${width}x${height}`, `${Math.round(size / 1024)} KB`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
