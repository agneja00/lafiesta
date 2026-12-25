import styles from "./Reveal.module.scss";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { shouldRevealInstantly } from "@/utils/prerender";

const STAGGER_LIMIT = 5;
const STAGGER_STEP_MS = 120;
const STAGGER_MAX_DELAY_MS = 1000;
const OBSERVER_OPTIONS = { rootMargin: "0px 0px -10% 0px", threshold: 0.1 };

const isObserverSupported = () => typeof window !== "undefined" && "IntersectionObserver" in window;

const isInViewport = (element) => {
  const rect = element.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom > 0;
};

const byScreenPosition = (a, b) => {
  const topDiff = Math.round(a.boundingClientRect.top) - Math.round(b.boundingClientRect.top);
  return topDiff !== 0 ? topDiff : a.boundingClientRect.left - b.boundingClientRect.left;
};

const Reveal = ({
  as: Tag = "div",
  variant = "up",
  index = 0,
  className = "",
  style,
  children,
  ...rest
}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => !isObserverSupported());
  const [isInstant, setIsInstant] = useState(false);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || !shouldRevealInstantly()) return;

    if (variant === "stagger") {
      const visibleChildren = Array.from(element.children).filter(isInViewport);
      if (!visibleChildren.length) return;

      visibleChildren.forEach((child) => {
        child.dataset.revealed = "true";
      });
      setIsInstant(true);
      return;
    }

    if (!isInViewport(element)) return;

    setIsInstant(true);
    setIsVisible(true);
  }, [variant]);

  useEffect(() => {
    if (!isInstant) return;

    let secondFrame;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => setIsInstant(false));
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [isInstant]);

  useEffect(() => {
    const element = ref.current;
    if (!element || !isObserverSupported()) return;

    if (variant === "stagger") {
      let queueEnd = 0;

      const observer = new IntersectionObserver((entries) => {
        const now = performance.now();
        let start = Math.max(now, queueEnd);

        entries
          .filter((entry) => entry.isIntersecting && !entry.target.dataset.revealed)
          .sort(byScreenPosition)
          .forEach((entry) => {
            const delay = Math.min(start - now, STAGGER_MAX_DELAY_MS);
            entry.target.style.setProperty("--reveal-delay", `${delay}ms`);
            entry.target.dataset.revealed = "true";
            observer.unobserve(entry.target);
            start = now + delay + STAGGER_STEP_MS;
          });

        queueEnd = start;
      }, OBSERVER_OPTIONS);

      Array.from(element.children)
        .filter((child) => !child.dataset.revealed)
        .forEach((child) => observer.observe(child));

      return () => observer.disconnect();
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsVisible(true);
      observer.disconnect();
    }, OBSERVER_OPTIONS);

    observer.observe(element);
    return () => observer.disconnect();
  }, [variant]);

  const classes = [
    styles.reveal,
    styles[variant],
    isVisible && styles.visible,
    isInstant && styles.instant,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag
      ref={ref}
      className={classes}
      style={{ "--reveal-order": index % STAGGER_LIMIT, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
