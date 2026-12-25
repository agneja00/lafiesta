import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.scss";
import App from "./App.jsx";
import "./i18n";
import { startInstantReveal } from "./utils/prerender";

import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";

import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

const prerenderedElements = document.querySelectorAll("[data-prerendered]");

if (prerenderedElements.length) {
  startInstantReveal();
  prerenderedElements.forEach((element) => element.remove());
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
