import styles from "./Hero.module.scss";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaImages,
  FaInstagram,
} from "react-icons/fa6";
import { HERO_CATEGORIES } from "@/constants/heroCategories";
import { INSTAGRAM_URL } from "@/constants/contact";
import { ROUTES } from "@/constants/routes";
import { buildTo } from "@/utils/navigation";
import { getCloudinaryUrl, getCloudinarySrcSet } from "@/utils/cloudinary";
import Reveal from "@/components/Reveal/Reveal";

const FIRST_AUTOPLAY_MS = 2500;
const AUTOPLAY_MS = 3500;
const RESUME_AFTER_MS = 10000;
const LEAVE_MS = 600;
const ENTER_MS = 700;
const VISIBLE_CARDS = 4;
const SWIPE_THRESHOLD = 40;
const BACKDROP_WIDTH = 480;
const ROTATIONS = [-3, 4, -5, 3, -2, 5, -4, 2, -3];
const PHOTO_WIDTHS = [240, 360, 480, 640];
const PHOTO_SIZES = "(min-width: 64rem) 13.5rem, (min-width: 48rem) 12rem, 42vw";
const TOTAL = HERO_CATEGORIES.length;

const wrapIndex = (index) => (index + TOTAL) % TOTAL;

const getReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Hero = () => {
  const { t } = useTranslation();
  const { lang } = useParams();
  const heroRef = useRef(null);
  const timerRef = useRef(null);
  const touchStartX = useRef(null);
  const isFirstAutoplay = useRef(true);

  const [activeIndex, setActiveIndex] = useState(0);
  const [leavingIndex, setLeavingIndex] = useState(null);
  const [enteringIndex, setEnteringIndex] = useState(null);
  const [isResting, setIsResting] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [reduceMotion] = useState(getReducedMotion);

  const stack = Array.from({ length: VISIBLE_CARDS }, (_, position) =>
    wrapIndex(activeIndex + position)
  );
  const backdropIndexes = [wrapIndex(activeIndex - 1), activeIndex, wrapIndex(activeIndex + 1)];

  const schedule = (callback, delay) => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(callback, delay);
  };

  const goNext = useCallback(() => {
    if (leavingIndex !== null) return;

    if (reduceMotion) {
      setActiveIndex((index) => wrapIndex(index + 1));
      return;
    }

    setLeavingIndex(activeIndex);
    schedule(() => {
      setLeavingIndex(null);
      setActiveIndex((index) => wrapIndex(index + 1));
    }, LEAVE_MS);
  }, [activeIndex, leavingIndex, reduceMotion]);

  const goPrev = () => {
    if (leavingIndex !== null) return;

    const previous = wrapIndex(activeIndex - 1);
    setActiveIndex(previous);

    if (!reduceMotion) {
      setEnteringIndex(previous);
      schedule(() => setEnteringIndex(null), ENTER_MS);
    }
  };

  const goTo = (index) => {
    if (leavingIndex !== null || index === activeIndex) return;
    setIsResting(true);
    setActiveIndex(index);
  };

  const handleNext = () => {
    setIsResting(true);
    goNext();
  };

  const handlePrev = () => {
    setIsResting(true);
    goPrev();
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) < SWIPE_THRESHOLD) return;
    if (deltaX < 0) handleNext();
    else handlePrev();
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  useEffect(() => {
    const element = heroRef.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {
      threshold: 0.25,
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion || isHovered || !isInView || leavingIndex !== null) return;

    const delay = isResting
      ? RESUME_AFTER_MS
      : isFirstAutoplay.current
        ? FIRST_AUTOPLAY_MS
        : AUTOPLAY_MS;

    const id = setTimeout(() => {
      isFirstAutoplay.current = false;
      setIsResting(false);
      goNext();
    }, delay);

    return () => clearTimeout(id);
  }, [goNext, isResting, reduceMotion, isHovered, isInView, leavingIndex]);

  return (
    <section ref={heroRef} className={styles.hero}>
      <div className={styles.backdrop} aria-hidden="true">
        {backdropIndexes.map((index) => {
          const item = HERO_CATEGORIES[index];

          return (
            <div
              key={item.id}
              className={`${styles.backdropImage} ${index === activeIndex ? styles.backdropActive : ""}`}
              style={{
                "--image": `url(${getCloudinaryUrl(item.images[0].src, { width: BACKDROP_WIDTH })})`,
              }}
            />
          );
        })}
        <div className={styles.overlay} />
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <Reveal as="h1" className={styles.title}>
            {t("hero.title")}
          </Reveal>

          <Reveal as="p" index={1} className={styles.description}>
            {t("hero.description")}
          </Reveal>

          <Reveal index={2} className={styles.actions}>
            <Link
              to={buildTo({ to: ROUTES.GALLERY }, lang)}
              className={`${styles.button} ${styles.buttonPrimary}`}
            >
              <FaImages aria-hidden="true" />
              <span>{t("hero.cta")}</span>
            </Link>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.button} ${styles.buttonSecondary}`}
            >
              <FaInstagram aria-hidden="true" />
              <span>{t("hero.secondaryCta")}</span>
            </a>
          </Reveal>
        </div>

        <div
          className={styles.showcase}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className={styles.deck} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            {stack.map((index, position) => {
              const item = HERO_CATEGORIES[index];
              const isTop = position === 0;
              const label = t(item.labelKey);

              const cardClasses = [
                styles.card,
                index === leavingIndex && styles.cardOut,
                index === enteringIndex && styles.cardIn,
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <article
                  key={item.id}
                  className={cardClasses}
                  style={{
                    "--position": position,
                    "--rotate": `${ROTATIONS[index % ROTATIONS.length]}deg`,
                  }}
                  aria-hidden={!isTop}
                  onClick={isTop ? handleNext : undefined}
                >
                  <div className={styles.photos}>
                    {item.images.map((image, imageIndex) => (
                      <span
                        key={image.id}
                        className={styles.photo}
                        style={{ "--blur": `url(${getCloudinaryUrl(image.src, { width: 40 })})` }}
                      >
                        <img
                          src={getCloudinaryUrl(image.src, { width: PHOTO_WIDTHS[1] })}
                          srcSet={getCloudinarySrcSet(image.src, PHOTO_WIDTHS)}
                          sizes={PHOTO_SIZES}
                          alt={isTop ? t(image.altKey) : ""}
                          fetchPriority={index === 0 && imageIndex === 0 ? "high" : "auto"}
                          decoding="async"
                          draggable="false"
                        />
                      </span>
                    ))}
                  </div>

                  <Link
                    to={buildTo({ to: ROUTES.GALLERY, hash: `#${item.galleryId}` }, lang)}
                    className={styles.caption}
                    tabIndex={isTop ? 0 : -1}
                    aria-label={`${label} – ${t("hero.viewAll")}`}
                    onClick={(event) => event.stopPropagation()}
                  >
                    <span>{label}</span>
                    <span className={styles.arrow} aria-hidden="true">
                      <FaArrowRight />
                    </span>
                  </Link>
                </article>
              );
            })}
          </div>

          <div className={styles.controls}>
            <button
              type="button"
              className={styles.control}
              onClick={handlePrev}
              aria-label={t("hero.prev")}
            >
              <FaChevronLeft aria-hidden="true" />
            </button>

            <div className={styles.dots}>
              {HERO_CATEGORIES.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ""}`}
                  onClick={() => goTo(index)}
                  aria-label={t(item.labelKey)}
                  aria-current={index === activeIndex ? "true" : undefined}
                />
              ))}
            </div>

            <button
              type="button"
              className={styles.control}
              onClick={handleNext}
              aria-label={t("hero.next")}
            >
              <FaChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
