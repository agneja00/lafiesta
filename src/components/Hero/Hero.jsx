import styles from "./Hero.module.scss";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaImages,
  FaInstagram,
  FaPause,
  FaPlay,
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
const SWIPE_THRESHOLD = 40;
const AXIS_LOCK_PX = 6;
const DRAG_ROTATE_RATIO = 0.05;
const BACKDROP_WIDTH = 480;
const ROTATIONS = [-3, 4, -5, 3, -2, 5, -4, 2, -3];
const PHOTO_WIDTHS = [240, 360, 480, 640];
const PHOTO_SIZES = "(min-width: 64rem) 13.5rem, (min-width: 48rem) 12rem, 42vw";
const TOTAL = HERO_CATEGORIES.length;
const STEPS = [-1, 0, 1, 2, 3];
const HIDDEN_POSITION = 4;

const wrapIndex = (index) => (index + TOTAL) % TOTAL;

const getReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const afterNextPaint = (callback) => {
  requestAnimationFrame(() => requestAnimationFrame(callback));
};

const Hero = () => {
  const { t } = useTranslation();
  const { lang } = useParams();
  const heroRef = useRef(null);
  const deckRef = useRef(null);
  const topCardRef = useRef(null);
  const timerRef = useRef(null);
  const dragRef = useRef(null);
  const isFirstAutoplay = useRef(true);
  const isLeavingRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [leavingIndex, setLeavingIndex] = useState(null);
  const [leaveDirection, setLeaveDirection] = useState("right");
  const [isResting, setIsResting] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [autoplayRetry, setAutoplayRetry] = useState(0);
  const [reduceMotion] = useState(getReducedMotion);
  const [isPaused, setIsPaused] = useState(getReducedMotion);

  const backdropIndexes = [wrapIndex(activeIndex - 1), activeIndex, wrapIndex(activeIndex + 1)];

  const getSlideOf = (index) => t("hero.slideOf", { current: index + 1, total: TOTAL });

  const announcement =
    (isPaused || isResting) && leavingIndex === null
      ? `${t(HERO_CATEGORIES[activeIndex].labelKey)}, ${getSlideOf(activeIndex)}`
      : "";

  const go = useCallback(
    (step, direction) => {
      if (isLeavingRef.current) return;

      const target = wrapIndex(activeIndex + step);

      if (reduceMotion) {
        setActiveIndex(target);
        return;
      }

      isLeavingRef.current = true;
      const leaving = activeIndex;
      const leavingCard = topCardRef.current;
      const deck = deckRef.current;

      leavingCard?.classList.add(direction === "left" ? styles.cardOutLeft : styles.cardOutRight);
      deck?.classList.toggle(styles.revealPrevious, step < 0);

      afterNextPaint(() => {
        flushSync(() => {
          setLeaveDirection(direction);
          setLeavingIndex(leaving);
          setActiveIndex(target);
        });
        deck?.classList.remove(styles.revealPrevious);

        timerRef.current = setTimeout(() => {
          if (leavingCard) leavingCard.style.transition = "none";
          flushSync(() => setLeavingIndex(null));
          isLeavingRef.current = false;

          afterNextPaint(() => {
            if (leavingCard) leavingCard.style.transition = "";
          });
        }, LEAVE_MS);
      });
    },
    [activeIndex, reduceMotion]
  );

  const goTo = (index) => {
    if (isLeavingRef.current || index === activeIndex) return;
    setIsResting(true);
    setActiveIndex(index);
  };

  const handleNext = () => {
    setIsResting(true);
    go(1, "right");
  };

  const handlePrev = () => {
    setIsResting(true);
    go(-1, "left");
  };

  const handleSwipe = (deltaX) => {
    setIsResting(true);
    if (deltaX < 0) go(1, "left");
    else go(-1, "right");
  };

  const togglePause = () => {
    if (!isPaused) {
      setIsPaused(true);
      return;
    }

    setIsPaused(false);
    setIsResting(false);
    setIsHovered(false);
    setIsKeyboardFocused(false);
  };

  const handlePointerEnter = (event) => {
    if (event.pointerType === "mouse") setIsHovered(true);
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType === "mouse") setIsHovered(false);
  };

  const handleFocus = (event) => {
    if (event.target.matches(":focus-visible")) setIsKeyboardFocused(true);
  };

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsKeyboardFocused(false);
  };

  const moveCard = (card, deltaX) => {
    card.style.transform = `translate(${deltaX}px, 0) rotate(calc(var(--rotate) + ${
      deltaX * DRAG_ROTATE_RATIO
    }deg))`;
  };

  const resetDrag = () => {
    const card = dragRef.current?.card;

    if (card) {
      card.style.transform = "";
      card.style.transition = "";
    }

    deckRef.current?.classList.remove(styles.revealPrevious);
    dragRef.current = null;
  };

  const handleTouchStart = (event) => {
    if (isLeavingRef.current) return;

    const touch = event.touches[0];
    dragRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      deltaX: 0,
      axis: null,
      card: null,
    };
  };

  const handleTouchMove = (event) => {
    const drag = dragRef.current;
    if (!drag) return;

    const touch = event.touches[0];
    const deltaX = touch.clientX - drag.startX;
    const deltaY = touch.clientY - drag.startY;

    if (!drag.axis) {
      if (Math.abs(deltaX) < AXIS_LOCK_PX && Math.abs(deltaY) < AXIS_LOCK_PX) return;

      drag.axis = Math.abs(deltaX) > Math.abs(deltaY) ? "x" : "y";

      if (drag.axis === "x" && !reduceMotion && topCardRef.current) {
        drag.card = topCardRef.current;
        drag.card.style.transition = "none";
      }
    }

    if (drag.axis !== "x") return;

    drag.deltaX = deltaX;
    if (!drag.card) return;

    deckRef.current?.classList.toggle(styles.revealPrevious, deltaX > 0);
    moveCard(drag.card, deltaX);
  };

  const handleTouchEnd = () => {
    const drag = dragRef.current;
    resetDrag();

    if (drag?.axis !== "x" || Math.abs(drag.deltaX) < SWIPE_THRESHOLD) return;
    handleSwipe(drag.deltaX);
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
    const handleVisibilityChange = () => setIsPageVisible(!document.hidden);

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (
      isPaused ||
      isHovered ||
      isKeyboardFocused ||
      !isInView ||
      !isPageVisible ||
      leavingIndex !== null
    ) {
      return;
    }

    const delay = isResting
      ? RESUME_AFTER_MS
      : isFirstAutoplay.current
        ? FIRST_AUTOPLAY_MS
        : AUTOPLAY_MS;

    const id = setTimeout(() => {
      if (dragRef.current) {
        setAutoplayRetry((count) => count + 1);
        return;
      }

      isFirstAutoplay.current = false;
      setIsResting(false);
      go(1, "right");
    }, delay);

    return () => clearTimeout(id);
  }, [
    go,
    isResting,
    isPaused,
    isHovered,
    isKeyboardFocused,
    isInView,
    isPageVisible,
    leavingIndex,
    autoplayRetry,
  ]);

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
          role="region"
          aria-roledescription={t("hero.carousel")}
          aria-label={t("hero.carouselLabel")}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onFocus={handleFocus}
          onBlur={handleBlur}
        >
          <div
            ref={deckRef}
            className={styles.deck}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={resetDrag}
          >
            {STEPS.map((step) => {
              const index = wrapIndex(activeIndex + step);
              const item = HERO_CATEGORIES[index];
              const isTop = step === 0;
              const isHiddenCard = step === -1 || step === 3;
              const label = t(item.labelKey);

              const cardClasses = [
                styles.card,
                step === -1 && styles.cardPrevious,
                step > 0 && styles.cardAfter,
                index === leavingIndex &&
                  (leaveDirection === "right" ? styles.cardOutRight : styles.cardOutLeft),
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <div
                  key={item.id}
                  ref={isTop ? topCardRef : undefined}
                  className={cardClasses}
                  style={{
                    "--position": step === -1 ? HIDDEN_POSITION : step,
                    "--rotate": `${ROTATIONS[index % ROTATIONS.length]}deg`,
                  }}
                  inert={!isTop}
                  role={isTop ? "group" : undefined}
                  aria-roledescription={isTop ? t("hero.slide") : undefined}
                  aria-label={isTop ? getSlideOf(index) : undefined}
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
                          alt={t(image.altKey)}
                          loading={isHiddenCard ? "lazy" : "eager"}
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
                    aria-label={`${label} – ${t("hero.viewAll")}`}
                    onClick={(event) => event.stopPropagation()}
                  >
                    <span>{label}</span>
                    <span className={styles.arrow} aria-hidden="true">
                      <FaArrowRight />
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>

          <div className={styles.controls}>
            <button
              type="button"
              className={styles.control}
              onClick={togglePause}
              aria-label={t(isPaused ? "hero.play" : "hero.pause")}
            >
              {isPaused ? (
                <FaPlay className={styles.playIcon} aria-hidden="true" />
              ) : (
                <FaPause aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              className={styles.control}
              onClick={handlePrev}
              aria-label={t("hero.prev")}
            >
              <FaChevronLeft aria-hidden="true" />
            </button>

            <span className={styles.counter} aria-hidden="true">
              {activeIndex + 1} / {TOTAL}
            </span>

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

          <p className={styles.srOnly} aria-live="polite" aria-atomic="true">
            {announcement}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
