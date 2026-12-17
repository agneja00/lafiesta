import styles from "./HowToOrder.module.scss";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import CardList from "@/components/CardList/CardList";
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
          <p className={styles.urgentText}>
            <strong className={styles.urgentTitle}>{t("orderSteps.urgent.title")}</strong>{" "}
            {t("orderSteps.urgent.text")}
          </p>

          <Link
            to={buildTo({ to: ROUTES.HOME, hash: "#kontaktai" }, lang)}
            className={styles.urgentLink}
          >
            {t("orderSteps.urgent.link")} →
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default HowToOrder;
