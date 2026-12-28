import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import MoroccoPageScroll from "./MoroccoPageScroll";
import MoroccoSummary from "./MoroccoSummary";
import "../../styles/morocco/Morocco.css";
import "../../styles/morocco/Morocco-navbar.css";
import "../../styles/morocco/Morocco-responsive.css";
import "../../styles/morocco/Morocco-dialects.css";

function MoroccoLayout() {
  const { i18n } = useTranslation();
  const language = i18n.resolvedLanguage || i18n.language;

  useEffect(() => {
    if (!["en", "ar", "zgh"].includes(language)) {
      i18n.changeLanguage("en");
    }
  }, [i18n, language]);

  return (
    <MoroccoPageScroll
      language={language}
      direction={language === "ar" ? "rtl" : "ltr"}
    >
      <MoroccoSummary />
      <Outlet />
    </MoroccoPageScroll>
  );
}

export default MoroccoLayout;
