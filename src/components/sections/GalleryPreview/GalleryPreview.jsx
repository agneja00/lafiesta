import styles from "./GalleryPreview.module.scss";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaImages, FaMagnifyingGlassPlus } from "react-icons/fa6";
import { GALLERY_PREVIEW_IMAGES } from "@/constants/media";
import { ROUTES } from "@/constants/routes";
import { buildTo } from "@/utils/navigation";
import { getCloudinaryUrl, getCloudinarySrcSet } from "@/utils/cloudinary";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import Button from "@/components/Button/Button";
import Lightbox from "@/components/Lightbox/Lightbox";
import Reveal from "@/components/Reveal/Reveal";

const THUMB_WIDTHS = [300, 450, 600];
const THUMB_SIZES = "(min-width: 64rem) 280px, (min-width: 48rem) 33vw, 45vw";
const TITLE_ID = "gallery-preview-title";

const GalleryPreview = () => {
  const { t } = useTranslation();
  const { lang } = useParams();
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <>
      <section id="galerija" className={styles.section} aria-labelledby={TITLE_ID}>
        <div className={styles.container}>
          <Reveal>
            <SectionTitle id={TITLE_ID} subtitle={t("gallery.subtitle")}>
              {t("gallery.title")}
            </SectionTitle>
          </Reveal>

          <Reveal as="ul" role="list" variant="stagger" className={styles.gallery}>
            {GALLERY_PREVIEW_IMAGES.map((image, index) => (
              <li key={image.id}>
                <button
                  type="button"
                  className={styles.imageButton}
                  onClick={() => setSelectedIndex(index)}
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

          <Reveal className={styles.action}>
            <Button
              as="link"
              to={buildTo({ to: ROUTES.GALLERY }, lang)}
              variant="primary"
              size="medium"
              icon={FaImages}
            >
              {t("gallery.viewAll")}
            </Button>
          </Reveal>
        </div>
      </section>

      <Lightbox
        images={GALLERY_PREVIEW_IMAGES}
        selectedIndex={selectedIndex}
        onNavigate={setSelectedIndex}
        onClose={() => setSelectedIndex(null)}
      />
    </>
  );
};

export default GalleryPreview;
