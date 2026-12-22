import styles from "./ErrorPage.module.scss";
import { useEffect } from "react";
import { Link, isRouteErrorResponse, useLocation, useRouteError } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { IoHomeOutline, IoImagesOutline, IoRefreshOutline } from "react-icons/io5";
import Button from "@/components/Button/Button";
import { LOGO_URL } from "@/constants/media";
import { PHONE_NUMBER, PHONE_HREF } from "@/constants/contact";
import { ROUTES, SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from "@/constants/routes";
import { buildTo } from "@/utils/navigation";
import poppedBalloon from "@/assets/illustrations/popped-balloon.svg";

const getLanguage = (pathname) => {
  const segment = pathname.split("/")[1];
  return SUPPORTED_LANGUAGES.includes(segment) ? segment : DEFAULT_LANGUAGE;
};

const ErrorPage = ({ inLayout = false }) => {
  const error = useRouteError();
  const { pathname } = useLocation();
  const lang = getLanguage(pathname);
  const { t } = useTranslation(undefined, { lng: lang });

  const isNotFound = !error || (isRouteErrorResponse(error) && error.status === 404);
  const type = isNotFound ? "notFound" : "crash";
  const homeTo = buildTo({ to: ROUTES.HOME }, lang);

  useEffect(() => {
    const previousTitle = document.title;
    const robots = document.createElement("meta");

    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    document.documentElement.lang = lang;
    document.title = t(`errorPage.${type}.metaTitle`);

    return () => {
      robots.remove();
      document.title = previousTitle;
    };
  }, [lang, type, t]);

  const content = (
    <div className={styles.content}>
      <img src={poppedBalloon} alt="" className={styles.illustration} width="260" height="276" />

      {isNotFound && <span className={styles.code}>404</span>}

      <h1 className={styles.title}>{t(`errorPage.${type}.title`)}</h1>
      <p className={styles.text}>{t(`errorPage.${type}.text`)}</p>

      <div className={styles.actions}>
        {isNotFound ? (
          <>
            <Button as="link" to={homeTo} variant="primary" icon={IoHomeOutline}>
              {t("errorPage.home")}
            </Button>
            <Button
              as="link"
              to={buildTo({ to: ROUTES.GALLERY }, lang)}
              variant="outline"
              icon={IoImagesOutline}
            >
              {t("errorPage.gallery")}
            </Button>
          </>
        ) : (
          <>
            <Button
              variant="primary"
              icon={IoRefreshOutline}
              onClick={() => window.location.reload()}
            >
              {t("errorPage.reload")}
            </Button>
            <Button as="link" to={homeTo} variant="outline" icon={IoHomeOutline}>
              {t("errorPage.home")}
            </Button>
          </>
        )}
      </div>

      {!inLayout && (
        <p className={styles.help}>
          {t("errorPage.help")}{" "}
          <a href={PHONE_HREF} className={styles.phone}>
            {PHONE_NUMBER}
          </a>
        </p>
      )}
    </div>
  );

  if (inLayout) {
    return <section className={styles.section}>{content}</section>;
  }

  return (
    <div className={styles.page}>
      <Link to={homeTo} className={styles.logoLink} aria-label="La Fiesta">
        <img src={LOGO_URL} alt="" className={styles.logo} width="88" height="111" />
      </Link>

      <main className={styles.main}>{content}</main>
    </div>
  );
};

export default ErrorPage;
