import styles from "./LanguageSwitcher.module.scss";
import { useTranslation } from "react-i18next";
import { LANGUAGE_NAMES, SUPPORTED_LANGUAGES } from "@/constants/routes";
import useChangeLanguage from "@/hooks/useChangeLanguage";
import Button from "@/components/Button/Button";

const LanguageSwitcher = ({ className = "", onChange }) => {
  const { lang, changeLanguage } = useChangeLanguage();
  const { t } = useTranslation();

  const handleSelect = (code) => {
    if (changeLanguage(code)) onChange?.();
  };

  return (
    <div
      className={`${styles.switcher} ${className}`.trim()}
      role="group"
      aria-label={t("header.language")}
    >
      {SUPPORTED_LANGUAGES.map((code) => {
        const isActive = lang === code;
        const shortName = code.toUpperCase();

        return (
          <Button
            key={code}
            type="button"
            variant="language"
            size="compact"
            className={isActive ? styles.active : ""}
            onClick={() => handleSelect(code)}
            lang={code}
            aria-label={`${shortName} – ${LANGUAGE_NAMES[code]}`}
            aria-current={isActive ? "true" : undefined}
          >
            {shortName}
          </Button>
        );
      })}
    </div>
  );
};

export default LanguageSwitcher;
