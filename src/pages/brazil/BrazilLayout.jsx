import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import BrazilPageScroll from "./BrazilPageScroll";
import BrazilSummary from "./BrazilSummary";
import "../../styles/brazil/brazil.css";
import "../../styles/brazil/brazil-navbar.css";
import "../../styles/brazil/brazil-responsive.css";
import "../../styles/brazil/brazil-dialects.css";

function BrazilLayout() {
  const { i18n } = useTranslation();

  useEffect(() => {
    if (!["en", "pt"].includes(i18n.resolvedLanguage || i18n.language)) {
      i18n.changeLanguage("en");
    }
  }, [i18n]);

  return (
    <BrazilPageScroll>
      <BrazilSummary />
      <Outlet />
    </BrazilPageScroll>
  );
}

export default BrazilLayout;
