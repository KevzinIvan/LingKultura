import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import FrancePageScroll from "./FrancePageScroll";
import FranceSummary from "./FranceSummary";
import "../../styles/france/france.css";
import "../../styles/france/france-navbar.css";
import "../../styles/france/france-responsive.css";
import "../../styles/france/france-dialects.css";

function FranceLayout() {
  const { i18n } = useTranslation();

  useEffect(() => {
    if (!["en", "fr"].includes(i18n.resolvedLanguage || i18n.language)) {
      i18n.changeLanguage("en");
    }
  }, [i18n]);

  return (
    <FrancePageScroll>
      <FranceSummary />
      <Outlet />
    </FrancePageScroll>
  );
}

export default FranceLayout;
