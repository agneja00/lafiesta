import { useTranslation } from "react-i18next";
import { ROUTES } from "@/constants/routes";
import Seo from "@/components/Seo/Seo";
import Prices from "@/components/sections/Prices/Prices";
import GalleryCta from "@/components/sections/GalleryCta/GalleryCta";

const PricesPage = () => {
  const { t } = useTranslation();

  return (
    <>
      <Seo
        title={t("seo.prices.title")}
        description={t("seo.prices.description")}
        path={ROUTES.PRICES}
      />
      <Prices />
      <GalleryCta variant="prices" />
    </>
  );
};

export default PricesPage;
