import { useEffect, useState } from "react";

const TOP = "top";
const LINE_RATIO = 0.4;
const BOTTOM_OFFSET = 2;

const useActiveSection = (ids, enabled) => {
  const [active, setActive] = useState(TOP);

  useEffect(() => {
    if (!enabled) return;

    let frame = null;

    const update = () => {
      frame = null;
      const line = window.innerHeight * LINE_RATIO;
      let next = TOP;

      ids.forEach((id) => {
        const element = document.getElementById(id);
        if (!element) return;

        const rect = element.getBoundingClientRect();
        if (rect.top <= line) {
          next = rect.bottom > line ? id : null;
        }
      });

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - BOTTOM_OFFSET;

      if (atBottom && ids.length) {
        next = ids[ids.length - 1];
      }

      setActive(next);
    };

    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [ids, enabled]);

  return enabled ? active : null;
};

export default useActiveSection;
