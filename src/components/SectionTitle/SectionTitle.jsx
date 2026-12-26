import styles from "./SectionTitle.module.scss";
import { FaHeart } from "react-icons/fa";

const SectionTitle = ({ children, subtitle, as: Tag = "h2", id, className = "" }) => {
  return (
    <div className={`${styles.wrapper} ${className}`.trim()}>
      <Tag id={id} className={styles.title}>
        {children}
      </Tag>

      <span className={styles.decoration} aria-hidden="true">
        <FaHeart className={styles.heart} />
      </span>

      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
};

export default SectionTitle;
