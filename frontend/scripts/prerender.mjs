// Runs after `vite build`. Turns the single-page app into real HTML pages so
// search engines and link previews can read them without running JavaScript:
//
//   dist/index.html, dist/guides/…/index.html   every public page, full content
//   dist/login|signup/index.html                own <head>, empty body
//   dist/app.html                               signed-in screens (noindex)
//   dist/404.html                               served by Vercel with a real 404
//   dist/sitemap.xml, dist/robots.txt
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const server = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const { PAGES, FORM_PAGES, APP_PAGE, NOT_FOUND_PAGE, SITE_URL, absoluteUrl, headTags, render } = server;

const template = await readFile(path.join(dist, "index.html"), "utf8");
const SEO_BLOCK = /<!--seo-->[\s\S]*?<!--\/seo-->/;
const ROOT = '<div id="root"></div>';
if (!SEO_BLOCK.test(template) || !template.includes(ROOT)) throw new Error("index.html is missing its prerender markers");

// Replacement functions, not strings: page text may contain "$&" or "$1".
const page = (meta, body = "") =>
  template
    .replace(SEO_BLOCK, () => headTags(meta, { allPages: PAGES, env: process.env }))
    .replace(ROOT, () => `<div id="root">${body}</div>`);

async function write(file, content) {
  const out = path.join(dist, file);
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, content);
}

const fileFor = (p) => (p === "/" ? "index.html" : `${p.slice(1)}/index.html`);

for (const p of PAGES) await write(fileFor(p.path), page(p, render(p.path)));
for (const p of FORM_PAGES) await write(fileFor(p.path), page(p));
await write("app.html", page(APP_PAGE));
await write("404.html", page(NOT_FOUND_PAGE, render("/404")));

const urls = [...PAGES, ...FORM_PAGES.filter((p) => p.path === "/signup")];
await write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (p) =>
      `  <url><loc>${absoluteUrl(p.path)}</loc><lastmod>${p.updated}</lastmod><changefreq>${p.changefreq}</changefreq><priority>${p.priority.toFixed(1)}</priority></url>`
  )
  .join("\n")}
</urlset>
`
);
await write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

await rm(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${PAGES.length} pages, ${FORM_PAGES.length} form pages, app.html, 404.html, sitemap.xml, robots.txt`);
