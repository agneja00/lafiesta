import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from "@/constants/routes";

const STORAGE_KEY = "lafiesta-lang";
const HINT_STORAGE_KEY = "lafiesta-lang-hint";

export const getSavedLanguage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return SUPPORTED_LANGUAGES.includes(saved) ? saved : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
};

export const saveLanguage = (lang) => {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
    return true;
  } catch {
    return false;
  }
};

export const getHintLanguage = () => {
  try {
    if (localStorage.getItem(HINT_STORAGE_KEY)) return null;
  } catch {
    return null;
  }

  const tags = navigator.languages?.length ? navigator.languages : [navigator.language];
  const codes = tags.filter(Boolean).map((tag) => tag.slice(0, 2).toLowerCase());

  if (codes.includes(DEFAULT_LANGUAGE)) return null;

  return codes.find((code) => SUPPORTED_LANGUAGES.includes(code)) ?? null;
};

export const dismissLanguageHint = () => {
  try {
    localStorage.setItem(HINT_STORAGE_KEY, "1");
    return true;
  } catch {
    return false;
  }
};
