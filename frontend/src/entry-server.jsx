// Build-time only: renders one public page to HTML for scripts/prerender.mjs.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppTree } from "./App.jsx";

export { PAGES, FORM_PAGES, APP_PAGE, NOT_FOUND_PAGE } from "./seo/pages.js";
export { headTags } from "./seo/head.js";
export { SITE_URL, absoluteUrl } from "./seo/site.js";

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppTree />
      </StaticRouter>
    </StrictMode>
  );
}
