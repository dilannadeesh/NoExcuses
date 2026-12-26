import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { initAnalytics } from "./lib/analytics";
import { initNative } from "./lib/native";

initAnalytics();
initNative();

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// See the boot script in index.html: these visitors never use the ready-made HTML.
if (document.documentElement.dataset.boot === "app") {
  root.textContent = "";
  delete document.documentElement.dataset.boot;
}

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
