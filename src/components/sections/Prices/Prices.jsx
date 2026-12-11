import styles from "./Prices.module.scss";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaArrowRight } from "react-icons/fa6";
import { PRICE_BLOCKS } from "@/constants/prices";
import { ROUTES } from "@/constants/routes";
import { buildTo } from "@/utils/navigation";
import { getCloudinaryUrl, getCloudinarySrcSet } from "@/utils/cloudinary";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import Reveal from "@/components/Reveal/Reveal";

const PHOTO_WIDTHS = [260, 380, 500];
const PHOTO_SIZES = "(min-width: 64rem) 15rem, (min-width: 48rem) 22vw, 45vw";
const LOCALES = { lt: "lt-LT", en: "en-IE", ru: "ru-RU" };

const formatPrice = (value, lang) =>
  new Intl.NumberFormat(LOCALES[lang] ?? LOCALES.lt, {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);

const getPriceText = (entry, t, lang) => {
  if (entry.priceKey) return t(entry.priceKey);

  const amount = formatPrice(entry.price, lang);
  return entry.prefix === "plus" ? `+${amount}` : `${t("prices.from")} ${amount}`;
};

const Prices = () => {
  const { t } = useTranslation();
  const { lang } = useParams();
  const [activeId, setActiveId] = useState(PRICE_BLOCKS[0].id);
  const chipsRef = useRef(null);

  useEffect(() => {
    const blocks = PRICE_BLOCKS.map((block) => document.getElementById(block.id)).filter(Boolean);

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
  }, []);

  useEffect(() => {
    const row = chipsRef.current;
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
    <>
      <section className={styles.intro}>
        <div className={styles.container}>
          <Reveal>
            <SectionTitle subtitle={t("prices.subtitle")}>{t("prices.title")}</SectionTitle>
          </Reveal>
        </div>
      </section>

      <nav className={styles.chipsBar} aria-label={t("prices.title")}>
        <div ref={chipsRef} className={styles.chips}>
          {PRICE_BLOCKS.map((block) => (
            <button
              key={block.id}
              type="button"
              data-id={block.id}
              className={`${styles.chip} ${activeId === block.id ? styles.chipActive : ""}`}
              onClick={() => scrollToBlock(block.id)}
              aria-current={activeId === block.id ? "true" : undefined}
            >
              {t(block.titleKey)}
            </button>
          ))}
        </div>
      </nav>

      {PRICE_BLOCKS.map((block, index) => {
        const gridClass = block.items.length % 4 === 0 ? styles.gridFour : styles.gridThree;

        return (
          <section
            key={block.id}
            id={block.id}
            className={`${styles.block} ${index % 2 === 0 ? styles.blockTinted : ""}`}
          >
            <div className={styles.container}>
              <div className={styles.blockHeader}>
                <Reveal as="h2" className={styles.blockTitle}>
                  {t(block.titleKey)}
                </Reveal>

                {block.galleryId && (
                  <Link
                    to={buildTo({ to: ROUTES.GALLERY, hash: `#${block.galleryId}` }, lang)}
                    className={styles.galleryLink}
                  >
                    {t("prices.viewInGallery")}
                    <FaArrowRight aria-hidden="true" />
                  </Link>
                )}
              </div>

              <Reveal variant="stagger" className={`${styles.grid} ${gridClass}`}>
                {block.items.map((entry) => (
                  <article key={entry.id} className={styles.card}>
                    <img
                      className={styles.photo}
                      src={getCloudinaryUrl(entry.photo.src, { width: PHOTO_WIDTHS[1] })}
                      srcSet={getCloudinarySrcSet(entry.photo.src, PHOTO_WIDTHS)}
                      sizes={PHOTO_SIZES}
                      alt={t(entry.photo.altKey)}
                      loading="lazy"
                      decoding="async"
                    />

                    <div className={styles.cardBody}>
                      <h3 className={styles.cardTitle}>
                        {entry.size
                          ? t("prices.sizeLabel", { size: entry.size })
                          : t(entry.labelKey)}
                      </h3>
                      <p className={styles.price}>{getPriceText(entry, t, lang)}</p>
                    </div>
                  </article>
                ))}
              </Reveal>

              {block.note && (
                <Reveal className={styles.note}>
                  <span>{t(block.note.labelKey)}</span>
                  <span className={styles.notePrice}>{getPriceText(block.note, t, lang)}</span>
                </Reveal>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
};

export default Prices;
