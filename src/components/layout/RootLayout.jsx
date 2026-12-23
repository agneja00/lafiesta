import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import ScrollToHash from "../ScrollToHash/ScrollToHash";
import Footer from "../Footer/Footer";
import ConsentManager from "../ConsentManager/ConsentManager";

const RootLayout = () => {
  return (
    <>
      <ScrollToHash />
      <ConsentManager />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default RootLayout;
