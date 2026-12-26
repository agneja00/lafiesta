import styles from "./HeaderMobile.module.scss";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaBars, FaTimes, FaInstagram, FaFacebookF, FaPhoneAlt } from "react-icons/fa";
import { LOGO_URL } from "@/constants/media";
import { INSTAGRAM_URL, FACEBOOK_URL, PHONE_HREF } from "@/constants/contact";
import ContactActions from "@/components/ContactActions/ContactActions";
import LanguageDropdown from "@/components/LanguageDropdown/LanguageDropdown";
import NavigationLinks from "../../NavigationLinks/NavigationLinks";
import useScrolled from "@/hooks/useScrolled";
import useHeaderHeight from "@/hooks/useHeaderHeight";
import useFocusTrap from "@/hooks/useFocusTrap";

const DESKTOP_BREAKPOINT = 1024;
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
    const handleResize = () => {
      if (window.innerWidth >= DESKTOP_BREAKPOINT) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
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
          {menuOpen ? <FaTimes fontSize={30} /> : <FaBars fontSize={30} />}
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
            aria-label={t("galleryContactCta.call")}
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

              <div className={styles.socials}>
                <span className={styles.socialsLabel}>{t("menu.followUs")}</span>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialIcon}
                  aria-label="Instagram"
                >
                  <FaInstagram aria-hidden="true" />
                </a>

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={`${styles.socialIcon} ${styles.socialIconFacebook}`}
                  aria-label="Facebook"
                >
                  <FaFacebookF aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
};

export default HeaderMobile;
