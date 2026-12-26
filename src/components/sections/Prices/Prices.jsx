import styles from "./Prices.module.scss";
import { useCallback, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaArrowRight } from "react-icons/fa6";
import { IoTimeOutline, IoCarOutline } from "react-icons/io5";
import { PRICE_BLOCKS } from "@/constants/prices";
import { ROUTES } from "@/constants/routes";
import { buildTo } from "@/utils/navigation";
import { getCloudinaryUrl, getCloudinarySrcSet } from "@/utils/cloudinary";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import CategoryChips from "@/components/CategoryChips/CategoryChips";
import Reveal from "@/components/Reveal/Reveal";
import Lightbox from "@/components/Lightbox/Lightbox";

const PHOTO_WIDTHS = [260, 380, 500, 640];
const PHOTO_SIZES = "(min-width: 64rem) 18rem, (min-width: 48rem) 30vw, 45vw";
const EAGER_PHOTO_COUNT = 4;
const LOCALES = { lt: "lt-LT", en: "en-IE", ru: "ru-RU" };

const INFO_ITEMS = [
  { id: "xl", icon: IoTimeOutline },
  { id: "delivery", icon: IoCarOutline },
];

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

const getItemTitle = (entry, t) =>
  entry.size ? t("prices.sizeLabel", { size: entry.size }) : t(entry.labelKey);

const Prices = () => {
  const { t } = useTranslation();
  const { lang } = useParams();
  const [lightbox, setLightbox] = useState(null);

  const chipItems = PRICE_BLOCKS.map((block) => ({
    id: block.id,
    label: t(block.chipKey ?? block.titleKey),
  }));

  const lightboxImages = useMemo(() => {
    const block = PRICE_BLOCKS.find((entry) => entry.id === lightbox?.blockId);
    if (!block) return [];

    return block.items.map((entry) => ({
      id: `${block.id}-${entry.id}`,
      src: entry.photo.src,
      altKey: entry.photo.altKey,
      caption: `${t(block.titleKey)} · ${getItemTitle(entry, t)} · ${getPriceText(entry, t, lang)}`,
    }));
  }, [lightbox?.blockId, t, lang]);

  const handleNavigate = useCallback((index) => {
    setLightbox((current) => ({ ...current, index }));
  }, []);

  const handleClose = useCallback(() => setLightbox(null), []);

  return (
    <>
      <section className={styles.intro}>
        <div className={styles.container}>
          <Reveal>
            <SectionTitle as="h1" subtitle={t("prices.subtitle")}>
              {t("prices.title")}
            </SectionTitle>
          </Reveal>

          <Reveal as="ul" role="list" className={styles.info}>
            {INFO_ITEMS.map(({ id, icon: Icon }) => (
              <li key={id} className={styles.infoItem}>
                <span className={styles.infoIcon} aria-hidden="true">
                  <Icon />
                </span>

                <div>
                  <p className={styles.infoTitle}>{t(`prices.info.${id}.title`)}</p>
                  <p className={styles.infoText}>{t(`prices.info.${id}.text`)}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <CategoryChips items={chipItems} ariaLabel={t("prices.title")} />

      {PRICE_BLOCKS.map((block, index) => {
        const isFirstBlock = index === 0;
        const blockClassName =
          index % 2 === 0 ? `${styles.block} ${styles.blockTinted}` : styles.block;

        return (
          <section key={block.id} id={block.id} className={blockClassName}>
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

              <Reveal as="ul" role="list" variant="stagger" className={styles.grid}>
                {block.items.map((entry, itemIndex) => {
                  const isEager = isFirstBlock && itemIndex < EAGER_PHOTO_COUNT;

                  return (
                    <li key={entry.id} className={styles.card}>
                      <button
                        type="button"
                        className={styles.photoButton}
                        aria-haspopup="dialog"
                        onClick={() => setLightbox({ blockId: block.id, index: itemIndex })}
                      >
                        <img
                          className={styles.photo}
                          src={getCloudinaryUrl(entry.photo.src, { width: PHOTO_WIDTHS[1] })}
                          srcSet={getCloudinarySrcSet(entry.photo.src, PHOTO_WIDTHS)}
                          sizes={PHOTO_SIZES}
                          alt={t(entry.photo.altKey)}
                          loading={isEager ? "eager" : "lazy"}
                          fetchPriority={isEager ? "high" : "auto"}
                          decoding="async"
                        />
                      </button>

                      <div className={styles.cardBody}>
                        <h3 className={styles.cardTitle}>{getItemTitle(entry, t)}</h3>
                        <p className={styles.price}>{getPriceText(entry, t, lang)}</p>
                      </div>
                    </li>
                  );
                })}
              </Reveal>

              {block.note && (
                <Reveal as="p" className={styles.note}>
                  <span>{t(block.note.labelKey)}</span>
                  <span className={styles.notePrice}>{getPriceText(block.note, t, lang)}</span>
                </Reveal>
              )}
            </div>
          </section>
        );
      })}

      <Lightbox
        images={lightboxImages}
        selectedIndex={lightbox ? lightbox.index : null}
        onNavigate={handleNavigate}
        onClose={handleClose}
        withContacts={false}
      />
    </>
  );
};

export default Prices;
