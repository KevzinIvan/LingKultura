import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import {
  FiArrowLeft,
  FiHome,
  FiMessageSquare,
} from "react-icons/fi";
import { MdOutlineTranslate } from "react-icons/md";
import CountryMobileNavbar from "../../components/CountryMobileNavbar";
import "../../styles/china/China-navbar.css";

function ChinaNavbar() {
  const { t, i18n } = useTranslation();

  return (
    <>
      <div className="china-navbar">
        <NavLink className="china-back-link" to="/explore">
          <FiArrowLeft aria-hidden="true" />
          {t("common.backToExplore")}
        </NavLink>

        <nav className="china-quick-nav" aria-label={t("common.chinaPageTools")}>
          <NavLink className="china-tool-link" to="/country/china" end>
            <FiHome aria-hidden="true" />
            <span>{t("common.chinaHome")}</span>
          </NavLink>
          <NavLink className="china-tool-link" to="/country/china/dialects">
            <FiMessageSquare aria-hidden="true" />
            <span>{t("common.dialects")}</span>
          </NavLink>
          <div
            className="china-language-switch"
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
              aria-label={t("common.switchToChinese")}
              aria-pressed={i18n.resolvedLanguage === "cn"}
              onClick={() => i18n.changeLanguage("cn")}
            >
              CN
            </button>
          </div>
        </nav>
      </div>
      <CountryMobileNavbar
        accent="var(--china-gold)"
        backLabel={t("common.backToExplore")}
        homeHref="/country/china"
        homeLabel={t("common.chinaHome")}
        dialectHref="/country/china/dialects"
        dialectLabel={t("common.dialects")}
        languageLabel={t("common.languageLabel")}
        englishLanguageLabel="EN"
        englishLanguageAriaLabel={t("common.switchToEnglish")}
        countryLanguageCode="cn"
        countryLanguageLabel="CN"
        countryLanguageAriaLabel={t("common.switchToChinese")}
        pageToolsLabel={t("common.chinaPageTools")}
      />
    </>
  );
}

export default ChinaNavbar;
