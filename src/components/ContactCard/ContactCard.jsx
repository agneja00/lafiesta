import styles from "./ContactCard.module.scss";
import { useTranslation } from "react-i18next";
import { IoLocationSharp } from "react-icons/io5";
import { FaClock } from "react-icons/fa6";
import { FLOWERS_DECORATION } from "@/constants/media";
import { WORKING_TIME } from "@/constants/contact";
import Reveal from "@/components/Reveal/Reveal";

const splitLastWord = (text = "") => {
  const trimmed = text.trim();
  const index = trimmed.lastIndexOf(" ");
  if (index === -1) return ["", trimmed];
  return [trimmed.slice(0, index + 1), trimmed.slice(index + 1)];
};

const ContactCard = ({
  id,
  titleId,
  title,
  description,
  actions,
  decoration = false,
  compact = false,
  children,
}) => {
  const { t } = useTranslation();
  const [titleStart, titleEnd] = splitLastWord(title);

  const sectionClasses = [
    styles.section,
    decoration && styles.withDecoration,
    compact && styles.compact,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section id={id} className={sectionClasses} aria-labelledby={titleId}>
      {decoration && (
        <Reveal
          as="img"
          variant="fade"
          className={styles.bleedImage}
          src={FLOWERS_DECORATION}
          alt=""
          aria-hidden="true"
          width="500"
          height="600"
          loading="lazy"
        />
      )}

      <div className={styles.card}>
        <Reveal className={styles.content}>
          <h2 id={titleId} className={styles.title}>
            {titleStart}
            <span className={styles.titleEnd}>
              {titleEnd}
              <span aria-hidden="true" className={styles.heart}>
                {"\u00A0"}♡
              </span>
            </span>
          </h2>

          <p className={styles.description}>{description}</p>

          <ul role="list" className={styles.infoList}>
            <li className={styles.infoItem}>
              <span className={styles.infoIcon} aria-hidden="true">
                <IoLocationSharp />
              </span>
              <div className={styles.infoText}>
                <span className={styles.infoLabel}>{t("contacts.addressLabel")}</span>
                <span className={styles.infoValue}>{t("contacts.address")}</span>
              </div>
            </li>

            <li className={styles.infoItem}>
              <span className={styles.infoIcon} aria-hidden="true">
                <FaClock />
              </span>
              <div className={styles.infoText}>
                <span className={styles.infoLabel}>{t("contacts.hoursLabel")}</span>
                <dl className={styles.hoursTable}>
                  <div className={styles.hoursRow}>
                    <dt>{t("contacts.everyday")}</dt>
                    <dd>{WORKING_TIME}</dd>
                  </div>
                </dl>
              </div>
            </li>
          </ul>

          {actions && <div className={styles.actions}>{actions}</div>}
        </Reveal>

        <Reveal index={2} className={styles.aside}>
          {children}
        </Reveal>
      </div>
    </section>
  );
};

export default ContactCard;
