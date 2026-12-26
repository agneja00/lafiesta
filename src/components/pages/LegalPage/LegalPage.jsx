import styles from "./LegalPage.module.scss";
import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import Button from "@/components/Button/Button";
import Seo from "@/components/Seo/Seo";
import { HAS_TRACKING } from "@/constants/analytics";
import { ROUTES } from "@/constants/routes";
import { openCookieSettings } from "@/utils/consent";

const PAGE_PATHS = {
  privacy: ROUTES.PRIVACY,
  cookies: ROUTES.COOKIES,
  delivery: ROUTES.DELIVERY,
};

const renderItem = (item) => {
  if (typeof item === "string") return item;

  const isExternal = item.href.startsWith("http");

  return (
    <a
      href={item.href}
      className={styles.link}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
    >
      {item.text}
    </a>
  );
};

const getItemKey = (item) => (typeof item === "string" ? item : item.href);

const LegalPage = ({ pageKey }) => {
  const { t } = useTranslation();
  const page = t(`legal.${pageKey}`, { returnObjects: true });

  const renderPart = (section, partKey) => {
    switch (partKey) {
      case "paragraphs":
        return (
          <Fragment key={partKey}>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
          </Fragment>
        );

      case "list":
        return (
          <ul key={partKey} role="list" className={styles.list}>
            {section.list.map((item) => (
              <li key={getItemKey(item)}>{renderItem(item)}</li>
            ))}
          </ul>
        );

      case "table":
        return (
          <div key={partKey} className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  {section.table.head.map((cell) => (
                    <th key={cell} scope="col">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.table.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, index) => (
                      <td key={`${row[0]}-${index}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case "settingsButton":
        if (!section.settingsButton || !HAS_TRACKING) return null;

        return (
          <Button
            key={partKey}
            variant="outline"
            onClick={openCookieSettings}
            className={styles.settingsButton}
          >
            {t("cookies.footerLink")}
          </Button>
        );

      default:
        return null;
    }
  };

  return (
    <section className={styles.section}>
      <Seo
        title={`${page.title} | La Fiesta`}
        description={page.intro}
        path={PAGE_PATHS[pageKey]}
      />

      <div className={styles.container}>
        <SectionTitle as="h1" subtitle={page.updated}>
          {page.title}
        </SectionTitle>

        <p className={styles.intro}>{page.intro}</p>

        {page.sections.map((section) => (
          <div key={section.title} className={styles.block}>
            <h2 className={styles.blockTitle}>{section.title}</h2>

            {Object.keys(section).map((partKey) => renderPart(section, partKey))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default LegalPage;
