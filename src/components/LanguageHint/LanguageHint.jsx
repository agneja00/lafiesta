import styles from "./LanguageHint.module.scss";
import { useEffect, useState } from "react";
import { FaXmark } from "react-icons/fa6";
import useChangeLanguage from "@/hooks/useChangeLanguage";
import { dismissLanguageHint, getHintLanguage } from "@/utils/languageStorage";

const HINT_TEXT = {
  en: {
    message: "This website is also available in English.",
    action: "Switch to English",
    close: "Close",
  },
  ru: {
    message: "Этот сайт есть на русском языке.",
    action: "Перейти на русский",
    close: "Закрыть",
  },
};

const LanguageHint = () => {
  const { lang, changeLanguage } = useChangeLanguage();
  const [initialLang] = useState(lang);
  const [hintLang] = useState(getHintLanguage);
  const [isClosed, setIsClosed] = useState(false);

  const hasChangedLanguage = lang !== initialLang;

  useEffect(() => {
    if (hintLang && hasChangedLanguage) dismissLanguageHint();
  }, [hintLang, hasChangedLanguage]);

  if (!hintLang || isClosed || hasChangedLanguage || hintLang === lang) return null;

  const text = HINT_TEXT[hintLang];

  const handleSwitch = () => {
    dismissLanguageHint();
    changeLanguage(hintLang);
  };

  const handleClose = () => {
    dismissLanguageHint();
    setIsClosed(true);
  };

  return (
    <div className={styles.hint} role="status" lang={hintLang}>
      <p className={styles.message}>{text.message}</p>

      <div className={styles.actions}>
        <button type="button" className={styles.action} onClick={handleSwitch}>
          {text.action}
        </button>

        <button
          type="button"
          className={styles.close}
          onClick={handleClose}
          aria-label={text.close}
        >
          <FaXmark aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default LanguageHint;
