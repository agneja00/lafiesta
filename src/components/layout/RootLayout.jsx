import styles from "./RootLayout.module.scss";
import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import ScrollToHash from "../ScrollToHash/ScrollToHash";
import Footer from "../Footer/Footer";
import ConsentManager from "../ConsentManager/ConsentManager";
import SkipLink from "@/components/SkipLink/SkipLink";
import { MAIN_CONTENT_ID } from "@/constants/a11y";

const RootLayout = () => {
  return (
    <>
      <SkipLink />
      <ScrollToHash />
      <ConsentManager />
      <Header />
      <main id={MAIN_CONTENT_ID} tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default RootLayout;
