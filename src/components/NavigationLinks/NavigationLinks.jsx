import styles from "./NavigationLinks.module.scss";
import { Link, useLocation, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { navLinks } from "@/constants/navLinks";
import { ROUTES } from "@/constants/routes";
import { buildTo, isLinkActive } from "@/utils/navigation";
import useActiveSection from "@/hooks/useActiveSection";

const TOP = "top";

const HOME_SECTION_IDS = navLinks
  .filter((link) => link.to === ROUTES.HOME && link.hash)
  .map((link) => link.hash.slice(1));

const NavigationLinks = ({
  links = navLinks,
  variant = "mobile",
  showIcons = false,
  onLinkClick,
}) => {
  const { lang } = useParams();
  const location = useLocation();
  const { t } = useTranslation();

  const isHome = location.pathname === `/${lang}`;
  const activeSection = useActiveSection(HOME_SECTION_IDS, isHome);

  const getIsActive = (link) => {
    if (isHome && link.to === ROUTES.HOME) {
      return link.hash ? activeSection === link.hash.slice(1) : activeSection === TOP;
    }

    return isLinkActive(link, location, lang);
  };

  const getAriaCurrent = (link, active) => {
    if (!active) return undefined;
    return link.hash ? "location" : "page";
  };

  return (
    <ul className={styles[variant]}>
      {links.map((link) => {
        const Icon = link.icon;
        const active = getIsActive(link);

        return (
          <li key={`${link.to}${link.hash || ""}`}>
            <Link
              to={buildTo(link, lang)}
              className={`${styles.link} ${active ? styles.active : ""}`}
              onClick={onLinkClick}
              aria-current={getAriaCurrent(link, active)}
            >
              {showIcons && Icon && <Icon className={styles.icon} aria-hidden="true" />}

              <span>{t(link.label)}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default NavigationLinks;
