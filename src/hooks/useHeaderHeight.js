import { useEffect } from "react";

const CSS_VARIABLE = "--header-height";

const useHeaderHeight = (ref) => {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const update = () => {
      const height = Math.floor(element.getBoundingClientRect().height);
      if (height > 0) {
        document.documentElement.style.setProperty(CSS_VARIABLE, `${height}px`);
      }
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(element, { box: "border-box" });
    window.addEventListener("orientationchange", update);

    return () => {
      observer.disconnect();
      window.removeEventListener("orientationchange", update);
    };
  }, [ref]);
};

export default useHeaderHeight;
