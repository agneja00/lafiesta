import styles from "./SkipLink.module.scss";
import { useTranslation } from "react-i18next";
import { MAIN_CONTENT_ID } from "@/constants/a11y";

const SkipLink = () => {
  const { t } = useTranslation();

  const handleClick = (event) => {
    event.preventDefault();
    document.getElementById(MAIN_CONTENT_ID)?.focus();
  };

  return (
    <a href={`#${MAIN_CONTENT_ID}`} className={styles.skipLink} onClick={handleClick}>
      {t("common.skipToContent")}
    </a>
  );
};

export default SkipLink;
