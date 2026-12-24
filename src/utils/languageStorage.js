import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from "@/constants/routes";

const STORAGE_KEY = "lafiesta-lang";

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
