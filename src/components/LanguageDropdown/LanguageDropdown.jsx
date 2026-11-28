import styles from "./LanguageDropdown.module.scss";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaChevronDown, FaCheck } from "react-icons/fa6";
import { SUPPORTED_LANGUAGES } from "@/constants/routes";

const LANGUAGE_NAMES = {
  lt: "Lietuvių",
  en: "English",
  ru: "Русский",
};

const LanguageDropdown = ({ className = "", onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { lang } = useParams();
  const { t } = useTranslation();

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event) => {
      if (!wrapperRef.current?.contains(event.target)) setIsOpen(false);
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const changeLanguage = (code) => {
    setIsOpen(false);
    if (code === lang) return;

    navigate({
      pathname: location.pathname.replace(`/${lang}`, `/${code}`),
      search: location.search,
      hash: location.hash,
    });

    onChange?.();
  };

  return (
    <div ref={wrapperRef} className={`${styles.wrapper} ${className}`.trim()}>
      <button
        type="button"
        className={styles.toggle}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={t("header.language", { defaultValue: "Language" })}
      >
        <span>{lang?.toUpperCase()}</span>
        <FaChevronDown
          className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <ul
          className={styles.menu}
          role="listbox"
          aria-label={t("header.language", { defaultValue: "Language" })}
        >
          {SUPPORTED_LANGUAGES.map((code) => {
            const isActive = code === lang;

            return (
              <li key={code} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  lang={code}
                  className={`${styles.option} ${isActive ? styles.optionActive : ""}`}
                  onClick={() => changeLanguage(code)}
                >
                  <span className={styles.code}>{code.toUpperCase()}</span>
                  <span className={styles.name}>{LANGUAGE_NAMES[code]}</span>
                  {isActive && <FaCheck className={styles.check} aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default LanguageDropdown;
