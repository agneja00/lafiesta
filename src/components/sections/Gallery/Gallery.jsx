import styles from "./Gallery.module.scss";
import { memo, useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { FaMagnifyingGlassPlus } from "react-icons/fa6";
import { GALLERY_BLOCKS, GALLERY_IMAGES } from "@/constants/media";
import { getCloudinaryUrl, getCloudinarySrcSet } from "@/utils/cloudinary";
import usePhotoDeepLink from "@/hooks/usePhotoDeepLink";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import CategoryChips from "@/components/CategoryChips/CategoryChips";
import Lightbox from "@/components/Lightbox/Lightbox";
import Reveal from "@/components/Reveal/Reveal";

const THUMB_WIDTHS = [260, 380, 500];
const THUMB_SIZES = "(min-width: 64rem) 220px, (min-width: 48rem) 28vw, 45vw";
const TITLE_ID = "gallery-title";

const CHIP_KEYS = {
  funeral: "gallery.chips.funeral",
  ribbons: "gallery.chips.ribbons",
  shop: "gallery.chips.shop",
};

const GalleryBlocks = memo(function GalleryBlocks({ onOpen }) {
  const { t } = useTranslation();

  return GALLERY_BLOCKS.map((block) => (
    <div key={block.id} id={block.id} className={styles.block}>
      <Reveal as="h2" className={styles.blockTitle}>
        {t(block.titleKey)}
        <span className={styles.count}>{block.images.length}</span>
      </Reveal>

      <Reveal as="ul" role="list" variant="stagger" className={styles.gallery}>
        {block.images.map((image) => (
          <li key={image.id}>
            <button
              type="button"
              className={styles.imageButton}
              onClick={() => onOpen(image.globalIndex)}
              aria-haspopup="dialog"
            >
              <img
                src={getCloudinaryUrl(image.src, { width: THUMB_WIDTHS[1] })}
                srcSet={getCloudinarySrcSet(image.src, THUMB_WIDTHS)}
                sizes={THUMB_SIZES}
                alt={t(image.altKey)}
                loading="lazy"
                decoding="async"
              />

              <span className={styles.zoom} aria-hidden="true">
                <FaMagnifyingGlassPlus />
              </span>
            </button>
          </li>
        ))}
      </Reveal>
    </div>
  ));
});

const Gallery = () => {
  const { t } = useTranslation();
  const [selectedIndex, setSelectedIndex] = usePhotoDeepLink(GALLERY_IMAGES);
  const selectRef = useRef(setSelectedIndex);

  useEffect(() => {
    selectRef.current = setSelectedIndex;
  }, [setSelectedIndex]);

  const handleOpen = useCallback((index) => {
    selectRef.current(index);
  }, []);

  const chipItems = GALLERY_BLOCKS.map((block) => ({
    id: block.id,
    label: t(CHIP_KEYS[block.id] ?? block.titleKey),
  }));

  return (
    <>
      <section className={styles.section} aria-labelledby={TITLE_ID}>
        <div className={styles.container}>
          <Reveal>
            <SectionTitle as="h1" id={TITLE_ID} subtitle={t("gallery.subtitle")}>
              {t("gallery.title")}
            </SectionTitle>
          </Reveal>
        </div>

        <CategoryChips items={chipItems} ariaLabel={t("gallery.title")} />

        <div className={`${styles.container} ${styles.blocks}`}>
          <GalleryBlocks onOpen={handleOpen} />
        </div>
      </section>

      <Lightbox
        images={GALLERY_IMAGES}
        selectedIndex={selectedIndex}
        onNavigate={setSelectedIndex}
        onClose={() => setSelectedIndex(null)}
      />
    </>
  );
};

export default Gallery;
