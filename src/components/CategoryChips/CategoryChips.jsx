import styles from "./CategoryChips.module.scss";
import { useEffect, useRef, useState } from "react";

const CategoryChips = ({ items, ariaLabel }) => {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const rowRef = useRef(null);
  const ids = items.map((item) => item.id).join(",");

  useEffect(() => {
    const blocks = ids
      .split(",")
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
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

  useEffect(() => {
    const row = rowRef.current;
    const chip = row?.querySelector(`[data-id="${activeId}"]`);
    if (!row || !chip) return;

    row.scrollTo({
      left: chip.offsetLeft - row.offsetWidth / 2 + chip.offsetWidth / 2,
      behavior: "smooth",
    });
  }, [activeId]);

  const scrollToBlock = (id) => {
    const element = document.getElementById(id);
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    setActiveId(id);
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
