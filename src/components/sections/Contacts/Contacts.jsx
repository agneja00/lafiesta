import styles from "./Contacts.module.scss";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaWaze } from "react-icons/fa6";
import { SiGooglemaps } from "react-icons/si";
import { IoLocationSharp, IoMapOutline } from "react-icons/io5";

import { GOOGLE_MAPS_EMBED_SRC, GOOGLE_MAPS_URL, WAZE_URL } from "@/constants/contact";
import ContactCard from "@/components/ContactCard/ContactCard";
import ContactActions from "@/components/ContactActions/ContactActions";
import Button from "@/components/Button/Button";
import Spinner from "@/components/Spinner/Spinner";
import mapPlaceholder from "@/assets/illustrations/map-placeholder.svg";

const Contacts = () => {
  const { t } = useTranslation();
  const [isMapShown, setIsMapShown] = useState(false);
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  return (
    <ContactCard
      id="kontaktai"
      titleId="contacts-title"
      title={t("contacts.title")}
      description={t("contacts.description")}
      actions={<ContactActions variant="menu" />}
      decoration
    >
      <div className={styles.mapFrame}>
        {isMapShown ? (
          <>
            {!isMapLoaded && (
              <div className={styles.mapLoading}>
                <Spinner />
              </div>
            )}

            <iframe
              src={GOOGLE_MAPS_EMBED_SRC}
              title={t("contacts.mapTitle")}
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={() => setIsMapLoaded(true)}
            />
          </>
        ) : (
          <div className={styles.mapPlaceholder}>
            <img src={mapPlaceholder} alt="" className={styles.mapBackground} />

            <span className={styles.mapPin} aria-hidden="true">
              <IoLocationSharp />
            </span>

            <p className={styles.mapAddress}>{t("contacts.mapAddress")}</p>

            <Button
              variant="primary"
              icon={IoMapOutline}
              onClick={() => setIsMapShown(true)}
              className={styles.mapShowButton}
            >
              {t("contacts.mapShow")}
            </Button>

            <p className={styles.mapNotice}>{t("contacts.mapNotice")}</p>
          </div>
        )}
      </div>

      <div className={styles.mapButtons}>
        <Button
          as="a"
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noreferrer"
          variant="outline"
          icon={SiGooglemaps}
          className={styles.mapButton}
        >
          {t("contacts.openGoogleMaps")}
        </Button>

        <Button
          as="a"
          href={WAZE_URL}
          target="_blank"
          rel="noreferrer"
          variant="outline"
          icon={FaWaze}
          className={styles.mapButton}
        >
          {t("contacts.openWaze")}
        </Button>
      </div>
    </ContactCard>
  );
};

export default Contacts;
