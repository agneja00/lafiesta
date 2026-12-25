import { useParams } from "react-router-dom";
import { SITE_URL, OG_LOCALES } from "@/constants/site";
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from "@/constants/routes";

const buildUrl = (lang, path) => (path ? `${SITE_URL}/${lang}/${path}` : `${SITE_URL}/${lang}`);

const Seo = ({
  title,
  description,
  path = "",
  ogTitle,
  ogDescription,
  lang: langProp,
  noindex = false,
}) => {
  const params = useParams();
  const lang = langProp ?? params.lang ?? DEFAULT_LANGUAGE;

  if (noindex) {
    return (
      <>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="noindex" />
      </>
    );
  }

  const url = buildUrl(lang, path);

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {SUPPORTED_LANGUAGES.map((code) => (
        <link key={code} rel="alternate" hrefLang={code} href={buildUrl(code, path)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={buildUrl(DEFAULT_LANGUAGE, path)} />

      <meta property="og:title" content={ogTitle ?? title} />
      <meta property="og:description" content={ogDescription ?? description} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={OG_LOCALES[lang]} />
      {SUPPORTED_LANGUAGES.filter((code) => code !== lang).map((code) => (
        <meta key={code} property="og:locale:alternate" content={OG_LOCALES[code]} />
      ))}
    </>
  );
};

export default Seo;
