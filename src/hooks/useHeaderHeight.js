import { useEffect } from "react";

const CSS_VARIABLE = "--header-height";
const SETTLE_MS = 150;

const useHeaderHeight = (ref) => {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let timer = null;
    let lastHeight = 0;

    const update = () => {
      timer = null;
      const height = Math.floor(element.getBoundingClientRect().height);
      if (height > 0 && height !== lastHeight) {
        lastHeight = height;
        document.documentElement.style.setProperty(CSS_VARIABLE, `${height}px`);
      }
    };

    const scheduleUpdate = () => {
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(update, SETTLE_MS);
    };

    update();

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(element, { box: "border-box" });
    window.addEventListener("orientationchange", scheduleUpdate);

    return () => {
      observer.disconnect();
      window.removeEventListener("orientationchange", scheduleUpdate);
      if (timer !== null) window.clearTimeout(timer);
    };
  }, [ref]);
};

export default useHeaderHeight;
