import { Navigate, Outlet, useLocation, useParams } from "react-router-dom";
import { useLayoutEffect } from "react";
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES } from "@/constants/routes";
import { getSavedLanguage, saveLanguage } from "@/utils/languageStorage";
import LanguageHint from "@/components/LanguageHint/LanguageHint";

const LanguageValidator = () => {
  const { lang } = useParams();
  const { pathname, search, hash } = useLocation();
  const { i18n } = useTranslation();
  const isSupported = SUPPORTED_LANGUAGES.includes(lang);

  useLayoutEffect(() => {
    if (!isSupported) return;

    document.documentElement.lang = lang;
    saveLanguage(lang);

    if (i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
  }, [lang, isSupported, i18n]);

  if (!isSupported) {
    return (
      <Navigate to={{ pathname: `/${getSavedLanguage()}${pathname}`, search, hash }} replace />
    );
  }

  return (
    <>
      <Outlet />
      <LanguageHint />
    </>
  );
};

export default LanguageValidator;
