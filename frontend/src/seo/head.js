// Builds the <head> tags and JSON-LD for one page. Used only at build time
// (scripts/prerender.mjs); in-app navigation is handled by HeadManager.
import { APP_STORE_URL, PLAY_STORE_URL, SITE_NAME, SITE_URL, absoluteUrl } from "./site.js";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const ORG_ID = `${SITE_URL}/#organization`;
const publisher = { "@id": ORG_ID };

const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: ["No Excuses Badminton", "NoExcuses"],
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-512.png`, width: 512, height: 512 },
  sameAs: [APP_STORE_URL, PLAY_STORE_URL],
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: "No Excuses Badminton",
  url: `${SITE_URL}/`,
  inLanguage: "en",
  publisher,
};

const freeOffer = { "@type": "Offer", price: "0", priceCurrency: "SGD" };

function breadcrumbs(page) {
  const trail = [{ name: "Home", path: "/" }];
  if (page.type === "guide") trail.push({ name: "Guides", path: "/guides" });
  trail.push({ name: page.name, path: page.path });
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: absoluteUrl(t.path),
    })),
  };
}

export function jsonLdFor(page, allPages = []) {
  if (!page.path || page.type === "form") return null;
  const url = absoluteUrl(page.path);
  const graph = [organization, website];
  if (page.type !== "home") graph.push(breadcrumbs(page));

  if (page.type === "home") {
    graph.push({
      "@type": "MobileApplication",
      name: SITE_NAME,
      url,
      description: page.description,
      applicationCategory: "SportsApplication",
      operatingSystem: "iOS, Android",
      installUrl: [APP_STORE_URL, PLAY_STORE_URL],
      image: `${SITE_URL}${page.image}`,
      offers: freeOffer,
      publisher,
    });
  }
  if (page.tool) {
    graph.push({
      "@type": "WebApplication",
      name: page.name,
      url,
      description: page.description,
      applicationCategory: "SportsApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      offers: freeOffer,
      publisher,
    });
  }
  if (page.type === "guides") {
    graph.push({
      "@type": "CollectionPage",
      name: page.title,
      url,
      description: page.description,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: allPages
          .filter((p) => p.type === "guide")
          .map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.name, url: absoluteUrl(g.path) })),
      },
    });
  }
  if (page.type === "guide") {
    graph.push({
      "@type": "Article",
      headline: page.name,
      description: page.description,
      url,
      mainEntityOfPage: url,
      inLanguage: "en",
      image: `${SITE_URL}${page.image}`,
      datePublished: `${page.published}T09:00:00+08:00`,
      dateModified: `${page.updated}T09:00:00+08:00`,
      author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/about` },
      publisher,
    });
  }
  // Same text as the FAQ shown on the page, which is what Google requires.
  if (page.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function headTags(page, { allPages = [], env = {} } = {}) {
  const image = `${SITE_URL}${page.image || "/og/home.png"}`;
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<meta name="robots" content="${
      page.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    }" />`,
  ];
  if (page.path) {
    const url = absoluteUrl(page.path);
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      `<link rel="alternate" hreflang="en-SG" href="${url}" />`,
      `<link rel="alternate" hreflang="x-default" href="${url}" />`,
      `<meta property="og:url" content="${url}" />`
    );
  }
  tags.push(
    `<meta property="og:type" content="${page.type === "guide" ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_SG" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(page.name || SITE_NAME)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`
  );
  // Search Console / Bing: set these in Vercel's environment variables and redeploy.
  if (page.type === "home") {
    if (env.GOOGLE_SITE_VERIFICATION)
      tags.push(`<meta name="google-site-verification" content="${esc(env.GOOGLE_SITE_VERIFICATION)}" />`);
    if (env.BING_SITE_VERIFICATION)
      tags.push(`<meta name="msvalidate.01" content="${esc(env.BING_SITE_VERIFICATION)}" />`);
  }
  const ld = jsonLdFor(page, allPages);
  if (ld) tags.push(`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`);
  return tags.join("\n    ");
}
