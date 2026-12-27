// Renders the studio and app share images: npm run og:images (macOS, Google Chrome installed, Node 22.18+ to read apps.ts).
// Networks cache images by URL: after changing the design, bump V here and in src/lib/metadata.ts.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp from "sharp";
import { apps } from "../src/content/apps.ts";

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
${shot("animequote/quotes_app.webp", "image/webp", "left:690px;top:140px;transform:rotate(-7deg);border:0;background:none;box-shadow:none;object-fit:contain;filter:drop-shadow(0 14px 24px #0007);width:224px")}
${shot("apruebasucamec/home.webp", "image/webp", "left:956px;top:140px;transform:rotate(7deg)")}
${shot("mtcquiz/home.webp", "image/webp", "left:822px;top:72px;width:226px;height:490px")}
</body>`;

const file = (name) => data(`src/lib/fonts/files/${name}`, "font/woff2");
const inter = file("inter-latin-wght-normal.woff2");
// Each app's display font, the color of its right panel and two real screenshots (none yet for unreleased apps).
// Cazadores Perú: never use screens with faces.
const looks = {
  animequote: { font: "playfair-display-latin-wght-normal.woff2", shots: ["quotes_app.webp", "category_app.webp"], framed: true },
  mtcquiz: { font: "outfit-latin-700-normal.woff2", panel: "#f59e0b", shots: ["home.webp", "exam-image.webp"] },
  apruebasucamec: { font: "poppins-latin-700-normal.woff2", shots: ["home.webp", "exam.webp"] },
  peruxhunter: { font: "archivo-latin-wght-wdth-normal.woff2", shots: ["filters.webp", "regime.webp"] },
  "anki-dojo": { font: "zen-kaku-gothic-new-latin-700-normal.woff2" },
  goals: { font: "gabarito-latin-wght-normal.woff2", panel: "#FFC93C", shots: ["home-es.webp", "answer-es.webp"] },
  cozygiftdrop: { font: "nunito-800-normal.ttf", panel: "#443666", shots: ["play-es.webp", "combo-es.webp"] },
  subtrack: { font: "inter-latin-wght-normal.woff2" },
  bestid: { font: "nunito-800-normal.ttf", panel: "#2F7D68" },
  rendi: { font: "inter-latin-wght-normal.woff2", panel: "#E8710A", shots: ["home-es.webp", "analysis-es.webp"] },
};

const appHtml = (app, locale) => {
  const { font: display, panel, shots, framed } = looks[app.slug];
  const { canvas, ink, muted, accent } = app.preview;
  const long = app.name.length > 12;
  const size = app.name.length > 13 ? 56 : long ? 66 : 84;
  const type = (path) => (path.endsWith("png") ? "image/png" : "image/webp");
  const img = (path, attrs) => `<img ${attrs} src="${data(`public${path}`, type(path))}">`;
  const icon = "src" in app.icon ? img(app.icon.src, 'class="icon"') : `<div class="icon glyph">${app.icon.glyph}</div>`;
  const art = shots
    ? shots.map((f, i) => img(`/apps/${app.slug}/${f}`, `class="${framed ? "framed" : "phone"}" style="left:${[700, 934][i]}px;top:${[64, 92][i]}px;transform:rotate(${[-5, 6][i]}deg)"`)).join("")
    : "glyph" in app.icon
      ? `<div class="art">${app.icon.glyph}</div>`
      : img(app.icon.src, 'class="art-icon"');
  return `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:D;font-weight:100 900;src:url(${file(display)})}
@font-face{font-family:I;font-weight:100 900;src:url(${inter})}
@font-face{font-family:F;font-weight:700;src:url(${font(700)})}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:${canvas}}
.panel,.art{position:absolute;left:660px;top:0;width:540px;height:630px}
.panel{background:${panel ?? accent}}
.art{display:grid;place-items:center;color:${canvas};font:700 360px D,"Hiragino Sans"}
.art-icon{position:absolute;left:810px;top:195px;width:240px;height:240px;border-radius:56px;box-shadow:0 18px 40px #0005}
.icon{position:absolute;left:64px;top:70px;width:120px;height:120px;border-radius:29px}
.glyph{display:grid;place-items:center;background:${accent};color:${canvas};font:700 62px D,"Hiragino Sans"}
h1{position:absolute;left:64px;top:224px;font:700 ${size}px/1.02 D;letter-spacing:-.035em;white-space:nowrap;color:${ink}}
p{position:absolute;left:64px;top:${long ? 316 : 336}px;width:530px;font:500 34px/1.25 I;text-wrap:balance;color:${muted}}
.by{position:absolute;left:64px;top:482px;display:flex;align-items:center;gap:12px;font:700 26px F;color:${accent}}
.by svg{width:30px}
.framed{position:absolute;width:236px;filter:drop-shadow(0 14px 22px #0008)}
.phone{position:absolute;width:236px;height:512px;object-fit:cover;object-position:top;border:8px solid #131217;border-radius:39px;background:#131217;box-shadow:0 18px 40px #0007}
</style><body><div class="panel"></div>${icon}<h1>${app.name}</h1><p>${app.tagline[locale]}</p>
<div class="by"><svg viewBox="5 6 22 21"><path d="M5 27V6l7 6h8l7-6v21z" fill="currentColor"/><path d="M11 18h3v2h-3zM18 18h3v2h-3z" fill="${canvas}"/></svg>Nekodojo</div>${art}</body>`;
};

mkdirSync("public/og", { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "og-"));
try {
  const jobs = Object.keys(copy).flatMap((locale) => [
    [`nekodojo-${locale}`, html(copy[locale])],
    ...apps.map((app) => [`${app.slug}-${locale}`, appHtml(app, locale)]),
  ]);
  for (const [name, content] of jobs) {
    const page = join(tmp, `${name}.html`);
    const png = join(tmp, `${name}.png`);
    writeFileSync(page, content);
    execFileSync(CHROME, ["--headless=new", "--hide-scrollbars", "--window-size=1200,630", "--force-device-scale-factor=2", `--user-data-dir=${join(tmp, "p")}`, `--screenshot=${png}`, `file://${page}`], { stdio: "ignore", timeout: 60000 });
    const out = `public/og/${name}-${V}.jpg`;
    const { width, height, size } = await sharp(png).resize(1200, 630).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(out);
    console.log(out, `${width}x${height}`, `${Math.round(size / 1024)} KB`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
