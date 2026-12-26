// The single list of public pages. It drives the prerendered HTML, <title> and
// meta tags, canonical URLs, structured data and sitemap.xml, so a page added
// here is wired up everywhere. Titles: aim for 60 characters or fewer including
// the brand. Descriptions: 155 or fewer. (test-seo.mjs enforces both.)
//
// Everything not listed here (groups, profile, admin, shared tournament
// results) is served from app.html, which is marked noindex.
import { FEATURES } from "../content/features.js";
import { GUIDES } from "../content/guideMeta.js";
import { HOME_FAQS } from "../content/homeFaqs.js";

const LEGAL_UPDATED = "2026-10-23";

export const PAGES = [
  {
    path: "/",
    type: "home",
    title: "NoExcuses Badminton: Score, Ranking & Match Planner App",
    description:
      "Free app for badminton groups: log games, rank players fairly, plan balanced doubles matches, run round-robin tournaments and split court fees.",
    image: "/og/home.png",
    updated: "2026-12-26",
    priority: 1,
    changefreq: "weekly",
    faqs: HOME_FAQS,
  },
  ...FEATURES.map((f) => ({
    path: `/${f.slug}`,
    type: "feature",
    name: f.name,
    title: f.seoTitle,
    description: f.description,
    image: `/og/${f.slug}.png`,
    updated: f.updated,
    priority: 0.9,
    changefreq: "monthly",
    faqs: f.faqs,
    tool: f.tool,
  })),
  {
    path: "/guides",
    type: "guides",
    name: "Guides",
    title: "Badminton Guides for Groups & Organisers | NoExcuses",
    description:
      "Plain-English badminton guides: the new 15-point scoring, fair doubles rotation, ranking systems, round-robin formats and booking courts in Singapore.",
    image: "/og/guides.png",
    updated: "2026-12-26",
    priority: 0.8,
    changefreq: "weekly",
  },
  ...GUIDES.map((g) => ({
    path: `/guides/${g.slug}`,
    type: "guide",
    name: g.title,
    title: g.seoTitle,
    description: g.description,
    image: `/og/${g.slug}.png`,
    published: g.published,
    updated: g.updated,
    priority: 0.8,
    changefreq: "monthly",
    faqs: g.faqs,
  })),
  {
    path: "/about",
    type: "page",
    name: "About",
    title: "About NoExcuses Badminton & How We Write Our Guides",
    description:
      "What NoExcuses Badminton is, who it is for, how it stays free of ads, and how we check and correct the badminton guides on this site.",
    updated: "2026-12-26",
    priority: 0.4,
    changefreq: "yearly",
  },
  {
    path: "/support",
    type: "page",
    name: "Support",
    title: "Support | NoExcuses Badminton",
    description:
      "Get help with your NoExcuses Badminton account, group, match results or rankings. Replies usually within 1–2 business days.",
    updated: LEGAL_UPDATED,
    priority: 0.3,
    changefreq: "yearly",
  },
  {
    path: "/privacy",
    type: "page",
    name: "Privacy policy",
    title: "Privacy Policy | NoExcuses Badminton",
    description:
      "What NoExcuses Badminton collects, why, who can see it, and how to have it deleted. No ads, and we do not sell your data.",
    updated: LEGAL_UPDATED,
    priority: 0.2,
    changefreq: "yearly",
  },
  {
    path: "/terms",
    type: "page",
    name: "Terms of service",
    title: "Terms of Service | NoExcuses Badminton",
    description: "The terms for using NoExcuses Badminton on the website, iPhone and Android apps.",
    updated: LEGAL_UPDATED,
    priority: 0.2,
    changefreq: "yearly",
  },
  {
    path: "/delete-account",
    type: "page",
    name: "Delete your account",
    title: "Delete Your Account | NoExcuses Badminton",
    description:
      "How to delete your NoExcuses Badminton account and personal data yourself, what gets removed, and what your group keeps.",
    updated: LEGAL_UPDATED,
    priority: 0.2,
    changefreq: "yearly",
  },
];

// Indexable, but their forms are drawn in the browser: they get their own
// <head> and an empty body (the phone apps open straight on /login).
export const FORM_PAGES = [
  {
    path: "/signup",
    type: "form",
    title: "Create a Free Account | NoExcuses Badminton",
    description:
      "Create a free NoExcuses Badminton account and set up your group: scores, rankings, fair matches and court-fee splitting in one place.",
    updated: "2026-12-26",
    priority: 0.5,
    changefreq: "yearly",
  },
  {
    path: "/login",
    type: "form",
    title: "Log In | NoExcuses Badminton",
    description: "Log in to NoExcuses Badminton to see your groups, rankings, games and shared court costs.",
    updated: "2026-12-26",
    priority: 0.3,
    changefreq: "yearly",
  },
];

export const NOT_FOUND_PAGE = {
  path: null,
  type: "notfound",
  title: "Page Not Found | NoExcuses Badminton",
  description: "That page doesn't exist. Try the badminton match generator, the guides or the home page.",
  noindex: true,
};

// Signed-in screens and shared links. `path: null` means "no canonical".
export const APP_PAGE = {
  path: null,
  type: "app",
  title: "NoExcuses Badminton",
  description: "Track games, plan fair matches and split court costs with your badminton group.",
  noindex: true,
};

const BY_PATH = new Map([...PAGES, ...FORM_PAGES].map((p) => [p.path, p]));

const APP_PATH = /^\/(groups|tournaments|t|profile|admin|forgot-password|reset-password)(\/|$)/;

export function pageFor(pathname) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return BY_PATH.get(clean) || (APP_PATH.test(clean) ? APP_PAGE : NOT_FOUND_PAGE);
}
