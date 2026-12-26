import styles from "./HeaderDesktop.module.scss";
import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaPhoneAlt } from "react-icons/fa";
import { navLinks } from "@/constants/navLinks";
import { LOGO_URL } from "@/constants/media";
import { PHONE_HREF, PHONE_NUMBER } from "@/constants/contact";
import useScrolled from "@/hooks/useScrolled";
import useHeaderHeight from "@/hooks/useHeaderHeight";
import Button from "../../Button/Button";
import LanguageSwitcher from "../../LanguageSwitcher/LanguageSwitcher";
import NavigationLinks from "@/components/NavigationLinks/NavigationLinks";

const HeaderDesktop = () => {
  const { lang } = useParams();
  const { t } = useTranslation();
  const headerRef = useRef(null);

  const isScrolled = useScrolled(80);
  useHeaderHeight(headerRef);

  const leftLinks = navLinks.slice(1, 4);
  const rightLinks = navLinks.slice(4);

  return (
    <header ref={headerRef} className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <nav className={styles.nav} aria-label={t("header.mainNav")}>
        <NavigationLinks links={leftLinks} variant="desktopLeft" />

        <Link
          to={`/${lang}`}
          className={styles.logoWrapper}
          aria-label={`La Fiesta — ${t("links.home")}`}
        >
          <img src={LOGO_URL} alt="La Fiesta Logo" className={styles.logo} />
        </Link>

        <div className={styles.rightSide}>
          <NavigationLinks links={rightLinks} variant="desktopRight" />

          <LanguageSwitcher className={styles.desktopLanguageSwitcher} />

          <Button
            as="a"
            href={PHONE_HREF}
            variant="primary"
            size="medium"
            icon={FaPhoneAlt}
            className={styles.cta}
            aria-label={`${t("galleryContactCta.call")} ${PHONE_NUMBER}`}
          >
            <span className={styles.ctaNumber}>{PHONE_NUMBER}</span>
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default HeaderDesktop;
