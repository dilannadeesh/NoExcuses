// Checks the built site the way a crawler sees it: `npm run build && npm run test:seo`.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { PAGES, FORM_PAGES } from "./src/seo/pages.js";
import { SITE_URL, absoluteUrl } from "./src/seo/site.js";

const read = (f) => readFileSync(new URL(`./dist/${f}`, import.meta.url), "utf8");
const has = (f) => existsSync(new URL(`./dist/${f}`, import.meta.url));
const fileFor = (p) => (p === "/" ? "index.html" : `${p.slice(1)}/index.html`);
const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const text = (html) => decode(html.replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<!-- -->/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
const one = (html, re, what) => {
  const m = [...html.matchAll(re)];
  assert.equal(m.length, 1, `${what}: expected exactly one, found ${m.length}`);
  return m[0][1];
};

const known = new Set([...PAGES, ...FORM_PAGES].map((p) => p.path));
const titles = new Set();
const descriptions = new Set();
const linked = new Map();

for (const p of [...PAGES, ...FORM_PAGES]) {
  const html = read(fileFor(p.path));
  const at = p.path;
  const title = decode(one(html, /<title>([^<]*)<\/title>/g, `${at} title`));
  const desc = decode(one(html, /<meta name="description" content="([^"]*)"/g, `${at} description`));
  assert.ok(title.length <= 60, `${at} title is ${title.length} characters`);
  assert.ok(desc.length <= 155, `${at} description is ${desc.length} characters`);
  assert.ok(!titles.has(title) && !descriptions.has(desc), `${at} repeats another page's title or description`);
  titles.add(title);
  descriptions.add(desc);
  assert.equal(one(html, /<link rel="canonical" href="([^"]*)"/g, `${at} canonical`), absoluteUrl(at));
  assert.match(one(html, /<meta name="robots" content="([^"]*)"/g, `${at} robots`), /^index/);
  const image = one(html, /<meta property="og:image" content="([^"]*)"/g, `${at} og:image`);
  assert.ok(has(image.replace(`${SITE_URL}/`, "")), `${at} share image is missing: ${image}`);
  if (p.type === "form") continue;

  one(html, /<h1[^>]*>([\s\S]*?)<\/h1>/g, `${at} h1`);
  const visible = text(html.slice(html.indexOf("<body>")));
  assert.ok(visible.split(" ").length > (p.type === "page" ? 60 : 300), `${at} has very little text in its HTML`);

  const graph = JSON.parse(one(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, `${at} JSON-LD`))["@graph"];
  const faq = graph.find((n) => n["@type"] === "FAQPage");
  assert.equal(!!faq, !!p.faqs?.length, `${at} FAQ schema`);
  for (const q of faq?.mainEntity ?? []) {
    assert.ok(visible.includes(q.name) && visible.includes(q.acceptedAnswer.text), `${at}: FAQ not visible on the page: ${q.name}`);
  }
  for (const [, href] of html.matchAll(/<a [^>]*?href="(\/[^"#?]*)"/g)) {
    assert.ok(known.has(href), `${at} links to ${href}, which is not a public page`);
    if (href !== at) linked.set(href, (linked.get(href) || 0) + 1);
  }
}
for (const p of PAGES) assert.ok((linked.get(p.path) || 0) >= 1, `nothing links to ${p.path}`);

const app = read("app.html");
assert.match(app, /<meta name="robots" content="noindex/);
assert.ok(!app.includes("canonical") && app.includes('<div id="root"></div>'));
assert.match(read("404.html"), /<meta name="robots" content="noindex/);

const locs = [...read("sitemap.xml").matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
assert.equal(locs.length, PAGES.length + 1);
for (const p of PAGES) assert.ok(locs.includes(absoluteUrl(p.path)), `sitemap is missing ${p.path}`);
assert.match(read("robots.txt"), /Sitemap: https:/);

// Every signed-in route must still reach the app now that unknown addresses are real 404s.
const { rewrites } = JSON.parse(readFileSync(new URL("./vercel.json", import.meta.url), "utf8"));
const toRegex = (s) => new RegExp(`^${s.replace(/\/:path\*/g, "(?:/.*)?")}$`);
const app404 = (path) => !rewrites.some((r) => toRegex(r.source).test(path));
for (const path of ["/groups/1", "/groups/1/log/2", "/groups/1/owe/add", "/tournaments/3", "/t/abc", "/profile", "/admin", "/forgot-password", "/reset-password"])
  assert.ok(!app404(path), `${path} would be a 404 on Vercel`);
const routes = [...readFileSync(new URL("./src/App.jsx", import.meta.url), "utf8").matchAll(/path="(\/[^"]*)"/g)].map((m) => m[1]);
for (const r of routes) {
  const sample = r.replace(/\/:[a-zA-Z]+\?/g, "").replace(/:[a-zA-Z]+/g, "1");
  assert.ok(known.has(sample) || r === "/guides/:slug" || !app404(sample), `route ${r} is neither a public page nor rewritten to app.html`);
}

console.log(`seo: ${PAGES.length} pages, ${locs.length} sitemap URLs, ${linked.size} linked pages checked`);
