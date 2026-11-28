import { createRoot, hydrateRoot } from "react-dom/client";
import { languageInstance } from "./i18n";
import { I18nextProvider } from "react-i18next";
import App from "./App";
import { type Lang } from "./data/content";
import "./styles/main.css";
const path = location.pathname;
let lang: Lang = path.startsWith("/en/") ? "en" : "fa";
try {
  if (path === "/" && localStorage.getItem("mmdoo-language") === "en") {
    location.replace("/en/" + location.hash);
    lang = "en";
  }
} catch {
  /* Private mode can disable storage. */
}
document.documentElement.lang = lang;
document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
const i18n = languageInstance(lang);
const root = document.getElementById("root")!;
const app = (
  <I18nextProvider i18n={i18n}>
    <App lang={lang} slug={path.split("/")[3]} />
  </I18nextProvider>
);
if (root.hasChildNodes() && !(path === "/" && lang === "en"))
  hydrateRoot(root, app);
else createRoot(root).render(app);
