import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import {
  FiArrowLeft,
  FiHome,
  FiMessageSquare,
} from "react-icons/fi";
import { MdOutlineTranslate } from "react-icons/md";
import CountryMobileNavbar from "../../components/CountryMobileNavbar";
import "../../styles/japan/Japan-navbar.css";

function JapanNavbar() {
  const { t, i18n } = useTranslation();

  return (
    <>
      <div className="japan-navbar">
        <NavLink className="japan-back-link" to="/explore">
          <FiArrowLeft aria-hidden="true" />
          {t("common.backToExplore")}
        </NavLink>

        <nav className="japan-quick-nav" aria-label={t("common.pageTools")}>
          <NavLink className="japan-tool-link" to="/country/japan">
            <FiHome aria-hidden="true" />
            <span>{t("common.japanHome")}</span>
          </NavLink>
          <NavLink className="japan-tool-link" to="/dialects">
            <FiMessageSquare aria-hidden="true" />
            <span>{t("common.dialects")}</span>
          </NavLink>
          <div
            className="japan-language-switch"
            role="group"
            aria-label={t("common.languageLabel")}
          >
            <MdOutlineTranslate aria-hidden="true" />
            <button
              type="button"
              aria-label={t("common.switchToEnglish")}
              aria-pressed={i18n.resolvedLanguage === "en"}
              onClick={() => i18n.changeLanguage("en")}
            >
              EN
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              aria-label={t("common.switchToJapanese")}
              aria-pressed={i18n.resolvedLanguage === "jp"}
              onClick={() => i18n.changeLanguage("jp")}
            >
              JP
            </button>
          </div>
        </nav>
      </div>
      <CountryMobileNavbar
        accent="#ba2636"
        backLabel={t("common.backToExplore")}
        homeHref="/country/japan"
        homeLabel={t("common.japanHome")}
        dialectHref="/dialects"
        dialectLabel={t("common.dialects")}
        languageLabel={t("common.languageLabel")}
        englishLanguageLabel="EN"
        englishLanguageAriaLabel={t("common.switchToEnglish")}
        countryLanguageCode="jp"
        countryLanguageLabel="JP"
        countryLanguageAriaLabel={t("common.switchToJapanese")}
        pageToolsLabel={t("common.pageTools")}
      />
    </>
  );
}

export default JapanNavbar;
