import styles from "./LanguageDropdown.module.scss";
import { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaChevronDown, FaCheck } from "react-icons/fa6";
import { LANGUAGE_NAMES, SUPPORTED_LANGUAGES } from "@/constants/routes";
import useChangeLanguage from "@/hooks/useChangeLanguage";

const LanguageDropdown = ({ className = "", onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const toggleRef = useRef(null);
  const menuId = useId();
  const { lang, changeLanguage } = useChangeLanguage();
  const { t } = useTranslation();

  const languageLabel = t("header.language");
  const currentCode = lang?.toUpperCase();

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event) => {
      if (!wrapperRef.current?.contains(event.target)) setIsOpen(false);
    };

    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;

      setIsOpen(false);
      toggleRef.current?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleBlur = (event) => {
    const nextFocus = event.relatedTarget;
    if (nextFocus && !event.currentTarget.contains(nextFocus)) setIsOpen(false);
  };

  const handleSelect = (code) => {
    setIsOpen(false);
    toggleRef.current?.focus();
    if (changeLanguage(code)) onChange?.();
  };

  return (
    <div ref={wrapperRef} className={`${styles.wrapper} ${className}`.trim()} onBlur={handleBlur}>
      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        aria-label={`${languageLabel}: ${currentCode}`}
      >
        <span>{currentCode}</span>
        <FaChevronDown
          className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <ul id={menuId} role="list" className={styles.menu} aria-label={languageLabel}>
          {SUPPORTED_LANGUAGES.map((code) => {
            const isActive = code === lang;

            return (
              <li key={code}>
                <button
                  type="button"
                  lang={code}
                  className={`${styles.option} ${isActive ? styles.optionActive : ""}`}
                  onClick={() => handleSelect(code)}
                  aria-current={isActive ? "true" : undefined}
                >
                  <span className={styles.code} aria-hidden="true">
                    {code.toUpperCase()}
                  </span>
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
