import styles from "./HeaderMobile.module.scss";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaBars, FaTimes, FaPhoneAlt } from "react-icons/fa";
import { LOGO_URL } from "@/constants/media";
import { PHONE_HREF, PHONE_NUMBER } from "@/constants/contact";
import ContactActions from "@/components/ContactActions/ContactActions";
import LanguageDropdown from "@/components/LanguageDropdown/LanguageDropdown";
import SocialLinks from "@/components/SocialLinks/SocialLinks";
import NavigationLinks from "../../NavigationLinks/NavigationLinks";
import useScrolled from "@/hooks/useScrolled";
import useHeaderHeight from "@/hooks/useHeaderHeight";
import useFocusTrap from "@/hooks/useFocusTrap";

const DESKTOP_QUERY = "(min-width: 64rem)";
const MENU_ID = "mobile-menu";

const HeaderMobile = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang } = useParams();
  const { t } = useTranslation();
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  const isScrolled = useScrolled(60);
  useHeaderHeight(headerRef);
  useFocusTrap(headerRef, menuOpen, { initialFocusRef: toggleRef });

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);

    const handleChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;

      setMenuOpen(false);
      toggleRef.current?.focus();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const handleClose = () => {
    setMenuOpen(false);
  };

  return (
    <header ref={headerRef} className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.bar}>
        <button
          ref={toggleRef}
          type="button"
          className={styles.iconButton}
          onClick={toggleMenu}
          aria-label={t(menuOpen ? "menu.close" : "menu.open")}
          aria-expanded={menuOpen}
          aria-controls={MENU_ID}
        >
          {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>

        <Link
          to={`/${lang}`}
          className={styles.logoWrapper}
          onClick={handleClose}
          aria-label={`La Fiesta — ${t("links.home")}`}
        >
          <img src={LOGO_URL} alt="La Fiesta Logo" className={styles.logo} />
        </Link>

        <div className={styles.actions}>
          <LanguageDropdown onChange={handleClose} />

          <a
            href={PHONE_HREF}
            className={styles.callButton}
            aria-label={`${t("galleryContactCta.call")} ${PHONE_NUMBER}`}
          >
            <FaPhoneAlt aria-hidden="true" />
          </a>
        </div>
      </div>

      {menuOpen && (
        <>
          <div className={styles.backdrop} onClick={handleClose} aria-hidden="true" />

          <div id={MENU_ID} className={styles.menu}>
            <nav aria-label={t("header.mainNav")}>
              <NavigationLinks variant="mobile" showIcons onLinkClick={handleClose} />
            </nav>

            <div className={styles.contact}>
              <p className={styles.groupLabel}>{t("menu.writeUs")}</p>

              <ContactActions variant="menu" />

              <SocialLinks variant="menu" className={styles.socials} />
            </div>
          </div>
        </>
      )}
    </header>
  );
};

export default HeaderMobile;
