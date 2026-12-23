import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import { FiArrowLeft, FiHome, FiMessageSquare } from "react-icons/fi";
import { MdOutlineTranslate } from "react-icons/md";
import CountryMobileNavbar from "../../components/CountryMobileNavbar";
import "../../styles/indonesia/Indonesia-navbar.css";

function IndonesiaNavbar() {
  const { t, i18n } = useTranslation();

  return (
    <>
      <div className="indonesia-navbar">
        <NavLink className="indonesia-back-link" to="/explore">
          <FiArrowLeft aria-hidden="true" />
          {t("common.backToExplore")}
        </NavLink>

        <nav
          className="indonesia-quick-nav"
          aria-label={t("indonesia.navigation.pageTools")}
        >
          <NavLink className="indonesia-tool-link" to="/country/indonesia" end>
            <FiHome aria-hidden="true" />
            <span>{t("indonesia.navigation.home")}</span>
          </NavLink>
          <NavLink
            className="indonesia-tool-link"
            to="/country/indonesia/dialects"
          >
            <FiMessageSquare aria-hidden="true" />
            <span>{t("common.dialects")}</span>
          </NavLink>
          <div
            className="indonesia-language-switch"
            role="group"
            aria-label={t("indonesia.navigation.languageLabel")}
          >
            <MdOutlineTranslate aria-hidden="true" />
            <button
              type="button"
              aria-label={t("indonesia.navigation.switchToEnglish")}
              aria-pressed={i18n.resolvedLanguage === "en"}
              onClick={() => i18n.changeLanguage("en")}
            >
              EN
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              aria-label={t("indonesia.navigation.switchToIndonesian")}
              aria-pressed={i18n.resolvedLanguage === "id"}
              onClick={() => i18n.changeLanguage("id")}
            >
              ID
            </button>
          </div>
        </nav>
      </div>
      <CountryMobileNavbar
        accent="var(--indonesia-crimson)"
        backLabel={t("common.backToExplore")}
        homeHref="/country/indonesia"
        homeLabel={t("indonesia.navigation.home")}
        dialectHref="/country/indonesia/dialects"
        dialectLabel={t("common.dialects")}
        languageLabel={t("indonesia.navigation.languageLabel")}
        englishLanguageLabel="EN"
        englishLanguageAriaLabel={t("indonesia.navigation.switchToEnglish")}
        countryLanguageCode="id"
        countryLanguageLabel="ID"
        countryLanguageAriaLabel={t("indonesia.navigation.switchToIndonesian")}
        pageToolsLabel={t("indonesia.navigation.pageTools")}
      />
    </>
  );
}

export default IndonesiaNavbar;
