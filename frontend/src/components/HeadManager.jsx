import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { pageFor } from "../seo/pages.js";
import { absoluteUrl } from "../seo/site.js";

function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!value) {
    el?.remove();
    return;
  }
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const meta = (name) => () => Object.assign(document.createElement("meta"), { name });
const link = (rel) => () => Object.assign(document.createElement("link"), { rel });

// Each page arrives with the right <head> already in its HTML. This keeps the
// title, description, canonical and robots tags right when someone then moves
// around inside the app without a page load.
export default function HeadManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = pageFor(pathname);
    document.title = page.title;
    setTag('meta[name="description"]', meta("description"), "content", page.description);
    setTag('meta[name="robots"]', meta("robots"), "content", page.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
    setTag('link[rel="canonical"]', link("canonical"), "href", page.path ? absoluteUrl(page.path) : null);
  }, [pathname]);
  return null;
}
