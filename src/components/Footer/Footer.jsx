import styles from "./Footer.module.scss";
import { useParams, useLocation, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaPhoneAlt, FaInstagram, FaFacebookF } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import { FaClock } from "react-icons/fa6";
import { LOGO_URL } from "@/constants/media";
import {
  PHONE_NUMBER,
  PHONE_HREF,
  INSTAGRAM_URL,
  FACEBOOK_URL,
  WORKING_TIME,
} from "@/constants/contact";
import { HAS_TRACKING } from "@/constants/analytics";
import { ROUTES } from "@/constants/routes";
import { buildTo } from "@/utils/navigation";
import { openCookieSettings } from "@/utils/consent";
import NavigationLinks from "../NavigationLinks/NavigationLinks";

const LEGAL_LINKS = [
  { to: ROUTES.PRIVACY, labelKey: "legal.privacy.title" },
  { to: ROUTES.COOKIES, labelKey: "legal.cookies.title" },
  { to: ROUTES.DELIVERY, labelKey: "legal.delivery.title" },
];

const Footer = () => {
  const { lang } = useParams();
  const { pathname } = useLocation();
  const { t } = useTranslation();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Link
            to={`/${lang}`}
            className={styles.logoLink}
            aria-label={`La Fiesta — ${t("links.home")}`}
          >
            <img src={LOGO_URL} alt="La Fiesta Logo" className={styles.logo} />
          </Link>

          <p className={styles.tagline}>{t("footer.tagline")}</p>
        </div>

        <nav aria-label={t("footer.nav")}>
          <NavigationLinks variant="footer" />
        </nav>

        <div className={styles.contact}>
          <a href={PHONE_HREF} className={styles.contactLink}>
            <FaPhoneAlt aria-hidden="true" />
            <span>{PHONE_NUMBER}</span>
          </a>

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

        <div className={styles.visit}>
          <span className={styles.heart} aria-hidden="true">
            ♡
          </span>

          <h2 className={styles.visitTitle}>{t("footer.visit.title")}</h2>

          <p className={styles.visitLine}>
            <IoLocationSharp aria-hidden="true" />
            <span>{t("contacts.address")}</span>
          </p>

          <p className={styles.visitLine}>
            <FaClock aria-hidden="true" />
            <span>
              {t("contacts.everyday")} {WORKING_TIME}
            </span>
          </p>
        </div>
      </div>

      <div className={styles.bottom}>
        <nav aria-label={t("footer.legalNav")}>
          <ul className={styles.legal}>
            {LEGAL_LINKS.map((link) => {
              const isActive = pathname === `/${lang}/${link.to}`;

              return (
                <li key={link.to}>
                  <Link
                    to={buildTo({ to: link.to }, lang)}
                    className={`${styles.legalLink} ${isActive ? styles.legalLinkActive : ""}`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {t(link.labelKey)}
                  </Link>
                </li>
              );
            })}

            {HAS_TRACKING && (
              <li>
                <button type="button" className={styles.legalLink} onClick={openCookieSettings}>
                  {t("cookies.footerLink")}
                </button>
              </li>
            )}
          </ul>
        </nav>

        <p className={styles.bottomText}>
          © 2026 La Fiesta. {t("footer.rights")} {t("footer.company")}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
