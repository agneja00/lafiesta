import styles from "./CategoryChips.module.scss";
import { useEffect, useRef, useState } from "react";

const SCROLL_LOCK_MS = 1000;

const getScrollBehavior = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

const CategoryChips = ({ items, ariaLabel }) => {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const rowRef = useRef(null);
  const isLockedRef = useRef(false);
  const lockTimerRef = useRef(null);
  const ids = items.map((item) => item.id).join(",");

  useEffect(() => {
    const blocks = ids
      .split(",")
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        if (isLockedRef.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, [ids]);

  useEffect(() => () => clearTimeout(lockTimerRef.current), []);

  useEffect(() => {
    const row = rowRef.current;
    const chip = row?.querySelector(`[data-id="${activeId}"]`);
    if (!row || !chip) return;

    row.scrollTo({
      left: chip.offsetLeft - row.offsetWidth / 2 + chip.offsetWidth / 2,
      behavior: getScrollBehavior(),
    });
  }, [activeId]);

  const lockObserver = () => {
    isLockedRef.current = true;
    clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      isLockedRef.current = false;
    }, SCROLL_LOCK_MS);
  };

  const scrollToBlock = (id) => {
    const element = document.getElementById(id);
    if (!element) return;

    lockObserver();
    setActiveId(id);
    element.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });

    const heading = element.querySelector("h2");
    if (!heading) return;

    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  };

  return (
    <nav className={styles.bar} aria-label={ariaLabel}>
      <ul ref={rowRef} className={styles.chips}>
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              data-id={item.id}
              className={`${styles.chip} ${activeId === item.id ? styles.chipActive : ""}`}
              onClick={() => scrollToBlock(item.id)}
              aria-current={activeId === item.id ? "true" : undefined}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default CategoryChips;
