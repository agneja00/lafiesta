import styles from "./SocialLinks.module.scss";
import { useId } from "react";
import { useTranslation } from "react-i18next";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import { INSTAGRAM_URL, FACEBOOK_URL } from "@/constants/contact";

const LINKS = [
  { id: "instagram", label: "Instagram", href: INSTAGRAM_URL, icon: FaInstagram },
  { id: "facebook", label: "Facebook", href: FACEBOOK_URL, icon: FaFacebookF, isSmall: true },
];

const SocialLinks = ({ variant = "footer", className = "" }) => {
  const { t } = useTranslation();
  const labelId = useId();

  const classes = [styles.socials, styles[variant], className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      <span id={labelId} className={styles.label}>
        {t("menu.followUs")}
      </span>

      <ul role="list" className={styles.list} aria-labelledby={labelId}>
        {LINKS.map(({ id, label, href, icon: Icon, isSmall }) => (
          <li key={id}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className={styles.link}
              aria-label={label}
            >
              <Icon className={isSmall ? styles.iconSmall : styles.icon} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SocialLinks;
