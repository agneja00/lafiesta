import "vanilla-cookieconsent/dist/cookieconsent.css";
import "./ConsentManager.scss";
import { useEffect, useRef } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import * as CookieConsent from "vanilla-cookieconsent";
import { HAS_ANALYTICS, HAS_MARKETING, HAS_TRACKING } from "@/constants/analytics";
import { ROUTES, SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from "@/constants/routes";
import { applyConsent, trackContactClick, trackPageView } from "@/utils/analytics";

let isStarted = false;

const CATEGORIES = {
  necessary: { enabled: true, readOnly: true },
  ...(HAS_ANALYTICS && {
    analytics: { autoClear: { cookies: [{ name: /^_ga/ }] } },
  }),
  ...(HAS_MARKETING && {
    marketing: { autoClear: { cookies: [{ name: /^_gcl/ }, { name: "_fbp" }] } },
  }),
};

const buildTranslation = (t, code) => {
  const policyLink = `<a href="/${code}/${ROUTES.COOKIES}">${t("cookies.policyLink")}</a>`;

  return {
    consentModal: {
      title: t("cookies.title"),
      description: `${t("cookies.description")} ${policyLink}`,
      acceptAllBtn: t("cookies.acceptAll"),
      acceptNecessaryBtn: t("cookies.rejectAll"),
      showPreferencesBtn: t("cookies.settings"),
    },
    preferencesModal: {
      title: t("cookies.preferencesTitle"),
      acceptAllBtn: t("cookies.acceptAll"),
      acceptNecessaryBtn: t("cookies.rejectAll"),
      savePreferencesBtn: t("cookies.save"),
      closeIconLabel: t("common.close"),
      sections: [
        { description: `${t("cookies.intro")} ${policyLink}` },
        {
          title: t("cookies.necessary.title"),
          description: t("cookies.necessary.description"),
          linkedCategory: "necessary",
        },
        HAS_ANALYTICS && {
          title: t("cookies.analytics.title"),
          description: t("cookies.analytics.description"),
          linkedCategory: "analytics",
        },
        HAS_MARKETING && {
          title: t("cookies.marketing.title"),
          description: t("cookies.marketing.description"),
          linkedCategory: "marketing",
        },
      ].filter(Boolean),
    },
  };
};

const syncConsent = () => {
  applyConsent({
    analytics: CookieConsent.acceptedCategory("analytics"),
    marketing: CookieConsent.acceptedCategory("marketing"),
  });
};

const ConsentManager = () => {
  const { lang } = useParams();
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  const initialLang = useRef(lang);
  const isFirstPath = useRef(true);

  useEffect(() => {
    if (!HAS_TRACKING || isStarted) return;
    isStarted = true;

    CookieConsent.run({
      revision: 1,
      guiOptions: {
        consentModal: {
          layout: "cloud",
          position: "bottom center",
          equalWeightButtons: true,
          flipButtons: false,
        },
        preferencesModal: {
          layout: "box",
          equalWeightButtons: true,
          flipButtons: false,
        },
      },
      categories: CATEGORIES,
      language: {
        default: SUPPORTED_LANGUAGES.includes(initialLang.current)
          ? initialLang.current
          : DEFAULT_LANGUAGE,
        translations: Object.fromEntries(
          SUPPORTED_LANGUAGES.map((code) => [code, buildTranslation(i18n.getFixedT(code), code)])
        ),
      },
      onConsent: syncConsent,
      onChange: syncConsent,
    });
  }, [i18n]);

  useEffect(() => {
    if (HAS_TRACKING && SUPPORTED_LANGUAGES.includes(lang)) {
      CookieConsent.setLanguage(lang);
    }
  }, [lang]);

  useEffect(() => {
    if (!HAS_TRACKING) return;

    if (isFirstPath.current) {
      isFirstPath.current = false;
      return;
    }

    trackPageView();
  }, [pathname]);

  useEffect(() => {
    if (!HAS_TRACKING) return;

    const handleClick = (event) => {
      const link = event.target.closest("a[href]");
      if (link) trackContactClick(link.getAttribute("href"));
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
};

export default ConsentManager;
