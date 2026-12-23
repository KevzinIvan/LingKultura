import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import { FiArrowLeft, FiHome, FiMessageSquare } from "react-icons/fi";
import { MdOutlineTranslate } from "react-icons/md";
import CountryMobileNavbar from "../../components/CountryMobileNavbar";
import "../../styles/america/America-navbar.css";

function AmericaNavbar() {
  const { t, i18n } = useTranslation();

  return (
    <>
      <div className="america-navbar">
        <NavLink className="america-back-link" to="/explore">
          <FiArrowLeft aria-hidden="true" />
          {t("common.backToExplore")}
        </NavLink>

        <nav
          className="america-quick-nav"
          aria-label={t("america.navigation.pageTools")}
        >
          <NavLink className="america-tool-link" to="/country/america" end>
            <FiHome aria-hidden="true" />
            <span>{t("america.navigation.home")}</span>
          </NavLink>
          <NavLink
            className="america-tool-link"
            to="/country/america/dialects"
          >
            <FiMessageSquare aria-hidden="true" />
            <span>{t("america.navigation.dialects")}</span>
          </NavLink>
          <div
            className="america-language-switch"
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
              aria-label={t("common.switchToIndonesian")}
              aria-pressed={i18n.resolvedLanguage === "id"}
              onClick={() => i18n.changeLanguage("id")}
            >
              ID
            </button>
          </div>
        </nav>
      </div>

      <CountryMobileNavbar
        accent="var(--america-sky)"
        backLabel={t("common.backToExplore")}
        homeHref="/country/america"
        homeLabel={t("america.navigation.home")}
        dialectHref="/country/america/dialects"
        dialectLabel={t("america.navigation.dialects")}
        languageLabel={t("common.languageLabel")}
        englishLanguageLabel="EN"
        englishLanguageAriaLabel={t("common.switchToEnglish")}
        countryLanguageCode="id"
        countryLanguageLabel="ID"
        countryLanguageAriaLabel={t("common.switchToIndonesian")}
        pageToolsLabel={t("america.navigation.pageTools")}
      />
    </>
  );
}

export default AmericaNavbar;
