import styles from "./HowToOrder.module.scss";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { IoStorefrontOutline, IoLocationOutline } from "react-icons/io5";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import CardList from "@/components/CardList/CardList";
import Button from "@/components/Button/Button";
import Reveal from "@/components/Reveal/Reveal";
import { ORDER_STEPS } from "@/constants/homeCards";
import { ROUTES } from "@/constants/routes";
import { buildTo } from "@/utils/navigation";

const HowToOrder = () => {
  const { t } = useTranslation();
  const { lang } = useParams();

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <Reveal>
          <SectionTitle>{t("orderSteps.title")}</SectionTitle>
        </Reveal>

        <CardList items={ORDER_STEPS} variant="step" />

        <Reveal className={styles.urgent}>
          <span className={styles.urgentIcon} aria-hidden="true">
            <IoStorefrontOutline />
          </span>

          <div className={styles.urgentBody}>
            <h3 className={styles.urgentTitle}>{t("orderSteps.urgent.title")}</h3>
            <p className={styles.urgentText}>{t("orderSteps.urgent.text")}</p>
          </div>

          <Button
            as="link"
            to={buildTo({ to: ROUTES.HOME, hash: "#kontaktai" }, lang)}
            variant="outline"
            size="medium"
            icon={IoLocationOutline}
          >
            {t("orderSteps.urgent.link")}
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default HowToOrder;
