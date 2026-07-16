import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFile(join(root, path));
const dataUri = async (path, mime) =>
  `data:${mime};base64,${(await read(path)).toString("base64")}`;

let html = (await read("index.html")).toString("utf8");
const css = (await read("styles.css")).toString("utf8");
const script = (await read("script.js")).toString("utf8");
const favicon = await dataUri("assets/favicon.svg", "image/svg+xml");
const previewHero = await dataUri("assets/hero-object-720.webp", "image/webp");
const alexisPortrait = await dataUri("assets/alexis-dispensa.png", "image/png");

html = html
  .replace(/\s*<meta property="og:image"[^>]*>/, "")
  .replace(/\s*<link rel="preload"[^>]*>/, "")
  .replace('href="assets/favicon.svg"', `href="${favicon}"`)
  .replace('<link rel="stylesheet" href="styles.css" />', `<style>\n${css}\n</style>`)
  .replaceAll("assets/hero-object-720.webp", previewHero)
  .replaceAll("assets/hero-object.webp", previewHero)
  .replaceAll("assets/hero-object.png", previewHero)
  .replaceAll("assets/alexis-dispensa.png", alexisPortrait)
  .replace('<script src="script.js"></script>', `<script>\n${script}\n</script>`);

await writeFile(join(root, "preview.html"), html);
