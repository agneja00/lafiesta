import styles from "./LanguageSwitcher.module.scss";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES } from "../../constants/routes";
import Button from "../Button/Button";

const LanguageSwitcher = ({ className = "", onChange }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { lang } = useParams();
  const { t } = useTranslation();

  const changeLanguage = (code) => {
    if (code === lang) return;

    navigate({
      pathname: location.pathname.replace(`/${lang}`, `/${code}`),
      search: location.search,
      hash: location.hash,
    });

    onChange?.();
  };

  return (
    <div
      className={`${styles.switcher} ${className}`.trim()}
      role="group"
      aria-label={t("header.language")}
    >
      {SUPPORTED_LANGUAGES.map((code) => {
        const isActive = lang === code;

        return (
          <Button
            key={code}
            type="button"
            variant="language"
            size="compact"
            className={isActive ? styles.active : ""}
            onClick={() => changeLanguage(code)}
            lang={code}
            aria-current={isActive ? "true" : undefined}
          >
            {code.toUpperCase()}
          </Button>
        );
      })}
    </div>
  );
};

export default LanguageSwitcher;
