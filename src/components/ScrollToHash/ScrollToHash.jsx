import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const HASH_SCROLL_DELAY = 100;
const HASH_CLEAR_FALLBACK = 1000;

const stripLanguage = (pathname) => pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "") || "/";

const getBehavior = (smooth) => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return smooth && !reduceMotion ? "smooth" : "instant";
};

const ScrollToHash = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const previous = useRef(null);

  useEffect(() => {
    const prev = previous.current;
    previous.current = location;

    if (prev !== null) {
      const languageChanged =
        prev.pathname !== location.pathname &&
        stripLanguage(prev.pathname) === stripLanguage(location.pathname);

      if (languageChanged) return;
    }

    const samePage = prev !== null && prev.pathname === location.pathname;

    const onlySearchChanged =
      samePage && prev.hash === location.hash && prev.search !== location.search;

    const hashCleared = samePage && prev.hash && !location.hash && prev.search === location.search;

    if (onlySearchChanged || hashCleared) return;

    if (location.hash) {
      let fallbackTimer = null;
      let cleared = false;

      const clearHash = () => {
        if (cleared) return;
        cleared = true;
        window.removeEventListener("scrollend", clearHash);
        clearTimeout(fallbackTimer);

        navigate(
          { pathname: location.pathname, search: location.search, hash: "" },
          { replace: true, preventScrollReset: true, state: location.state }
        );
      };

      const scrollTimer = setTimeout(() => {
        const element = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        element?.scrollIntoView({ behavior: getBehavior(true), block: "start" });

        window.addEventListener("scrollend", clearHash, { once: true });
        fallbackTimer = setTimeout(clearHash, HASH_CLEAR_FALLBACK);
      }, HASH_SCROLL_DELAY);

      return () => {
        clearTimeout(scrollTimer);
        clearTimeout(fallbackTimer);
        window.removeEventListener("scrollend", clearHash);
      };
    }

    window.scrollTo({ top: 0, left: 0, behavior: getBehavior(samePage) });
  }, [location, navigate]);

  return null;
};

export default ScrollToHash;
