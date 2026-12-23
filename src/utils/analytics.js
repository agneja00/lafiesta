import { GA_ID, GOOGLE_ADS_ID, META_PIXEL_ID } from "@/constants/analytics";

const state = {
  analytics: false,
  marketing: false,
  googleLoaded: false,
  gaConfigured: false,
  adsConfigured: false,
  metaLoaded: false,
};

const CONTACT_METHODS = [
  { method: "phone", test: (href) => href.startsWith("tel:") },
  { method: "sms", test: (href) => href.startsWith("sms:") },
  { method: "instagram", test: (href) => href.includes("instagram.com") || href.includes("ig.me") },
  { method: "messenger", test: (href) => href.includes("m.me/") || href.includes("messenger.com") },
  { method: "facebook", test: (href) => href.includes("facebook.com") },
  { method: "google_maps", test: (href) => href.includes("google.com/maps") },
  { method: "waze", test: (href) => href.includes("waze.com") },
];

const loadScript = (src) => {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
};

const getGtag = () => {
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments);
    };
  return window.gtag;
};

const syncGoogle = () => {
  const wantsGoogle = (state.analytics && GA_ID) || (state.marketing && GOOGLE_ADS_ID);
  if (!state.googleLoaded && !wantsGoogle) return;

  const gtag = getGtag();
  const marketing = state.marketing ? "granted" : "denied";

  if (!state.googleLoaded) {
    gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    gtag("js", new Date());
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID || GOOGLE_ADS_ID}`);
    state.googleLoaded = true;
  }

  gtag("consent", "update", {
    analytics_storage: state.analytics ? "granted" : "denied",
    ad_storage: marketing,
    ad_user_data: marketing,
    ad_personalization: marketing,
  });

  if (state.analytics && GA_ID && !state.gaConfigured) {
    gtag("config", GA_ID);
    state.gaConfigured = true;
  }

  if (state.marketing && GOOGLE_ADS_ID && !state.adsConfigured) {
    gtag("config", GOOGLE_ADS_ID);
    state.adsConfigured = true;
  }
};

const syncMeta = () => {
  if (!META_PIXEL_ID) return;

  if (state.metaLoaded) {
    window.fbq("consent", state.marketing ? "grant" : "revoke");
    return;
  }

  if (!state.marketing) return;

  const fbq = function fbq(...args) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  };

  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = window._fbq || fbq;

  loadScript("https://connect.facebook.net/en_US/fbevents.js");
  fbq("init", META_PIXEL_ID);
  fbq("track", "PageView");
  state.metaLoaded = true;
};

export const applyConsent = ({ analytics, marketing }) => {
  state.analytics = analytics;
  state.marketing = marketing;
  syncGoogle();
  syncMeta();
};

export const trackPageView = () => {
  if (state.metaLoaded && state.marketing) window.fbq("track", "PageView");
};

export const trackContactClick = (href) => {
  const match = CONTACT_METHODS.find(({ test }) => test(href));
  if (!match) return;

  if (state.gaConfigured && state.analytics) {
    window.gtag("event", "contact_click", { method: match.method });
  }

  if (state.metaLoaded && state.marketing) {
    window.fbq("track", "Contact", { method: match.method });
  }
};
