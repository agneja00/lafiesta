import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en/translation.json";
import lt from "./locales/lt/translation.json";
import ru from "./locales/ru/translation.json";

import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from "./constants/routes";
import { getSavedLanguage } from "./utils/languageStorage";

const getInitialLanguage = () => {
  if (typeof window === "undefined") return DEFAULT_LANGUAGE;

  const [, firstSegment] = window.location.pathname.split("/");

  if (SUPPORTED_LANGUAGES.includes(firstSegment)) return firstSegment;

  return getSavedLanguage();
};

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    lt: { translation: lt },
    ru: { translation: ru },
  },
  lng: getInitialLanguage(),
  fallbackLng: DEFAULT_LANGUAGE,
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
