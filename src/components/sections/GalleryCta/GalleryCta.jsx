import styles from "./GalleryCta.module.scss";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ContactCard from "@/components/ContactCard/ContactCard";
import ContactActions from "@/components/ContactActions/ContactActions";
import { ROUTES } from "@/constants/routes";
import { buildTo } from "@/utils/navigation";

const VARIANTS = {
  gallery: {
    titleKey: "galleryContactCta.galleryTitle",
    textKey: "galleryContactCta.galleryText",
    link: { to: ROUTES.PRICES, labelKey: "links.prices" },
  },
  prices: {
    titleKey: "galleryContactCta.pricesTitle",
    textKey: "galleryContactCta.pricesText",
    link: { to: ROUTES.GALLERY, labelKey: "links.gallery" },
  },
};

const GalleryCta = ({ variant = "gallery" }) => {
  const { t } = useTranslation();
  const { lang } = useParams();
  const { titleKey, textKey, link } = VARIANTS[variant];

  return (
    <ContactCard titleId="gallery-cta-title" title={t(titleKey)} description={t(textKey)} compact>
      <ContactActions variant="card" />

      <div className={styles.links}>
        <Link to={buildTo({ to: link.to }, lang)} className={styles.link}>
          {t(link.labelKey)} →
        </Link>

        <Link to={buildTo({ to: ROUTES.HOME, hash: "#kontaktai" }, lang)} className={styles.link}>
          {t("galleryContactCta.howToGet")} →
        </Link>
      </div>
    </ContactCard>
  );
};

export default GalleryCta;
