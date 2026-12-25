import { useTranslation } from "react-i18next";
import { ROUTES } from "@/constants/routes";
import Seo from "@/components/Seo/Seo";
import Gallery from "@/components/sections/Gallery/Gallery";
import GalleryCta from "@/components/sections/GalleryCta/GalleryCta";

const GalleryPage = () => {
  const { t } = useTranslation();

  return (
    <>
      <Seo
        title={t("seo.gallery.title")}
        description={t("seo.gallery.description")}
        path={ROUTES.GALLERY}
      />
      <Gallery />
      <GalleryCta />
    </>
  );
};

export default GalleryPage;
