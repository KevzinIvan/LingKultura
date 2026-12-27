import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import { FiArrowLeft, FiHome, FiMessageSquare } from "react-icons/fi";
import { MdOutlineTranslate } from "react-icons/md";
import CountryMobileNavbar from "../../components/CountryMobileNavbar";

function FranceNavbar() {
  const { t, i18n } = useTranslation();

  return (
    <>
      <div className="france-navbar">
        <NavLink className="france-back-link" to="/explore">
          <FiArrowLeft aria-hidden="true" />
          {t("common.backToExplore")}
        </NavLink>

        <nav
          className="france-quick-nav"
          aria-label={t("france.navigation.pageTools")}
        >
          <NavLink className="france-tool-link" to="/country/france" end>
            <FiHome aria-hidden="true" />
            <span>{t("france.navigation.home")}</span>
          </NavLink>
          <NavLink className="france-tool-link" to="/country/france/dialects">
            <FiMessageSquare aria-hidden="true" />
            <span>{t("france.navigation.dialects")}</span>
          </NavLink>
          <div
            className="france-language-switch"
            role="group"
            aria-label={t("common.languageLabel")}
          >
            <MdOutlineTranslate aria-hidden="true" />
            <button
              type="button"
              aria-label={t("france.navigation.switchToEnglish")}
              aria-pressed={i18n.resolvedLanguage === "en"}
              onClick={() => i18n.changeLanguage("en")}
            >
              EN
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              aria-label={t("france.navigation.switchToFrench")}
              aria-pressed={i18n.resolvedLanguage === "fr"}
              onClick={() => i18n.changeLanguage("fr")}
            >
              FR
            </button>
          </div>
        </nav>
      </div>

      <CountryMobileNavbar
        accent="var(--france-blue)"
        backLabel={t("common.backToExplore")}
        homeHref="/country/france"
        homeLabel={t("france.navigation.home")}
        dialectHref="/country/france/dialects"
        dialectLabel={t("france.navigation.dialects")}
        languageLabel={t("common.languageLabel")}
        englishLanguageLabel="EN"
        englishLanguageAriaLabel={t("france.navigation.switchToEnglish")}
        countryLanguageCode="fr"
        countryLanguageLabel="FR"
        countryLanguageAriaLabel={t("france.navigation.switchToFrench")}
        pageToolsLabel={t("france.navigation.pageTools")}
      />
    </>
  );
}

export default FranceNavbar;
