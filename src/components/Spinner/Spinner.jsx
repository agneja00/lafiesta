import styles from "./Spinner.module.scss";

const Spinner = ({ tone = "dark", className = "" }) => (
  <span className={`${styles.spinner} ${styles[tone]} ${className}`.trim()} aria-hidden="true" />
);

export default Spinner;
