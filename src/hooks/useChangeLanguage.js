import { useLocation, useNavigate, useParams } from "react-router-dom";

const useChangeLanguage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { lang } = useParams();

  const changeLanguage = (code) => {
    if (code === lang) return false;

    navigate({
      pathname: location.pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${code}`),
      search: location.search,
      hash: location.hash,
    });

    return true;
  };

  return { lang, changeLanguage };
};

export default useChangeLanguage;
