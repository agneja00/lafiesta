import styles from "./LegalPage.module.scss";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import Button from "@/components/Button/Button";
import { HAS_TRACKING } from "@/constants/analytics";
import { openCookieSettings } from "@/utils/consent";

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

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${page.title} | La Fiesta`;

    return () => {
      document.title = previousTitle;
    };
  }, [page.title]);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionTitle as="h1" subtitle={page.updated}>
          {page.title}
        </SectionTitle>

        <p className={styles.intro}>{page.intro}</p>

        {page.sections.map((section) => (
          <div key={section.title} className={styles.block}>
            <h2 className={styles.blockTitle}>{section.title}</h2>

            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}

            {section.list && (
              <ul className={styles.list}>
                {section.list.map((item) => (
                  <li key={getItemKey(item)}>{renderItem(item)}</li>
                ))}
              </ul>
            )}

            {section.table && (
              <div className={styles.tableWrap}>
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
            )}

            {section.settingsButton && HAS_TRACKING && (
              <Button
                variant="outline"
                onClick={openCookieSettings}
                className={styles.settingsButton}
              >
                {t("cookies.footerLink")}
              </Button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default LegalPage;
