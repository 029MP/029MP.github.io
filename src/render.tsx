import { renderToString } from "react-dom/server";
import { I18nextProvider } from "react-i18next";
import App from "./App";
import { languageInstance } from "./i18n";
import type { Lang } from "./data/content";
export function render(lang: Lang, slug?: string) {
  return renderToString(
    <I18nextProvider i18n={languageInstance(lang)}>
      <App lang={lang} slug={slug} />
    </I18nextProvider>,
  );
}
