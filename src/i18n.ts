import { createInstance } from "i18next";
import { initReactI18next } from "react-i18next";
import { nav, type Lang } from "./data/content";
export function languageInstance(lang: Lang) {
  const instance = createInstance();
  void instance.use(initReactI18next).init({
    lng: lang,
    fallbackLng: "fa",
    initAsync: false,
    resources: Object.fromEntries(
      (["fa", "en"] as const).map((l) => [
        l,
        {
          translation: Object.fromEntries(
            Object.entries(nav).map(([key, s]) => [key, s[l]]),
          ),
        },
      ]),
    ),
  });
  return instance;
}
