import { useEffect } from "react";
import { ROUTES } from "./constants/routes";
import RootLayout from "./components/layout/RootLayout";
import HomePage from "./components/pages/HomePage/HomePage";
import GalleryPage from "./components/pages/GalleryPage/GalleryPage";
import PricesPage from "./components/pages/PricesPage/PricesPage";
import LegalPage from "./components/pages/LegalPage/LegalPage";
import ErrorPage from "./components/pages/ErrorPage/ErrorPage";
import LanguageValidator from "./components/LanguageValidator/LanguageValidator";
import { getSavedLanguage } from "./utils/languageStorage";
import { endInstantReveal } from "./utils/prerender";
import { RouterProvider, createBrowserRouter, Navigate } from "react-router-dom";

const RootRedirect = () => <Navigate to={`/${getSavedLanguage()}`} replace />;

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootRedirect />,
  },
  {
    path: "/:lang",
    element: <LanguageValidator />,
    errorElement: <ErrorPage />,
    children: [
      {
        element: <RootLayout />,
        children: [
          {
            errorElement: <ErrorPage inLayout />,
            children: [
              { index: true, element: <HomePage /> },
              { path: ROUTES.GALLERY, element: <GalleryPage /> },
              { path: ROUTES.PRICES, element: <PricesPage /> },
              { path: ROUTES.PRIVACY, element: <LegalPage pageKey="privacy" /> },
              { path: ROUTES.COOKIES, element: <LegalPage pageKey="cookies" /> },
              { path: ROUTES.DELIVERY, element: <LegalPage pageKey="delivery" /> },
              { path: ROUTES.ERROR_GLOBAL, element: <ErrorPage inLayout /> },
            ],
          },
        ],
      },
    ],
  },
  { path: ROUTES.ERROR_GLOBAL, element: <ErrorPage /> },
]);

const App = () => {
  useEffect(() => {
    endInstantReveal();
  }, []);

  return <RouterProvider router={router} />;
};

export default App;
