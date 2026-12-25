import { useTranslation } from "react-i18next";
import { ROUTES } from "@/constants/routes";
import Seo from "@/components/Seo/Seo";
import Hero from "@/components/Hero/Hero";
import WhatWeCreate from "@/components/sections/WhatWeCreate/WhatWeCreate";
import GalleryPreview from "@/components/sections/GalleryPreview/GalleryPreview";
import WhyLaFiesta from "@/components/sections/WhyLaFiesta/WhyLaFiesta";
import HowToOrder from "@/components/sections/HowToOrder/HowToOrder";
import Contacts from "@/components/sections/Contacts/Contacts";

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <>
      <Seo
        title={t("seo.home.title")}
        description={t("seo.home.description")}
        ogTitle={t("seo.home.ogTitle")}
        ogDescription={t("seo.home.ogDescription")}
        path={ROUTES.HOME}
      />
      <Hero />
      <WhatWeCreate />
      <GalleryPreview />
      <WhyLaFiesta />
      <HowToOrder />
      <Contacts />
    </>
  );
};

export default HomePage;
