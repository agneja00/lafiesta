import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { preview } from "vite";
import { chromium } from "playwright";
import { ROUTES, SUPPORTED_LANGUAGES } from "../src/constants/routes.js";

const PORT = 4173;
const DIST = path.resolve("dist");

const PAGES = [
  ROUTES.HOME,
  ROUTES.GALLERY,
  ROUTES.PRICES,
  ROUTES.PRIVACY,
  ROUTES.COOKIES,
  ROUTES.DELIVERY,
];

const PRERENDERED_SELECTOR = [
  "title",
  'meta[name="description"]',
  'meta[name="robots"]',
  'link[rel="canonical"]',
  'link[rel="alternate"]',
  'meta[property="og:title"]',
  'meta[property="og:description"]',
  'meta[property="og:url"]',
  'meta[property^="og:locale"]',
].join(", ");

const CONSENT_CLASS_PREFIXES = ["cc--", "show--", "disable--"];

const routes = SUPPORTED_LANGUAGES.flatMap((lang) =>
  PAGES.map((page) => (page ? `${lang}/${page}` : lang))
);

const server = await preview({ preview: { port: PORT, strictPort: true } });
const browser = await chromium.launch();

try {
  const page = await browser.newPage({ reducedMotion: "reduce" });

  for (const route of routes) {
    await page.goto(`http://localhost:${PORT}/${route}`, { waitUntil: "load" });
    await page.waitForSelector('link[rel="canonical"]', { state: "attached" });

    const html = await page.evaluate(
      ({ selector, prefixes }) => {
        const root = document.documentElement;

        document.getElementById("cc-main")?.remove();

        [...root.classList]
          .filter((name) => prefixes.some((prefix) => name.startsWith(prefix)))
          .forEach((name) => root.classList.remove(name));

        if (!root.classList.length) root.removeAttribute("class");

        document.querySelectorAll(selector).forEach((element) => {
          element.setAttribute("data-prerendered", "");
        });

        return `<!doctype html>\n${root.outerHTML}`;
      },
      { selector: PRERENDERED_SELECTOR, prefixes: CONSENT_CLASS_PREFIXES }
    );

    const file = path.join(DIST, `${route}.html`);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html);

    console.log(`prerendered /${route}`);
  }
} finally {
  await browser.close();
  await server.close();
}
