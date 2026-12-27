import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import { FiArrowLeft, FiHome, FiMessageSquare } from "react-icons/fi";
import { MdOutlineTranslate } from "react-icons/md";
import CountryMobileNavbar from "../../components/CountryMobileNavbar";

function BrazilNavbar() {
  const { t, i18n } = useTranslation();

  return (
    <>
      <div className="brazil-navbar">
        <NavLink className="brazil-back-link" to="/explore">
          <FiArrowLeft aria-hidden="true" />
          {t("common.backToExplore")}
        </NavLink>

        <nav
          className="brazil-quick-nav"
          aria-label={t("brazil.navigation.pageTools")}
        >
          <NavLink className="brazil-tool-link" to="/country/brazil" end>
            <FiHome aria-hidden="true" />
            <span>{t("brazil.navigation.home")}</span>
          </NavLink>
          <NavLink className="brazil-tool-link" to="/country/brazil/dialects">
            <FiMessageSquare aria-hidden="true" />
            <span>{t("brazil.navigation.dialects")}</span>
          </NavLink>
          <div
            className="brazil-language-switch"
            role="group"
            aria-label={t("common.languageLabel")}
          >
            <MdOutlineTranslate aria-hidden="true" />
            <button
              type="button"
              aria-label={t("brazil.navigation.switchToEnglish")}
              aria-pressed={i18n.resolvedLanguage === "en"}
              onClick={() => i18n.changeLanguage("en")}
            >
              EN
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              aria-label={t("brazil.navigation.switchToPortuguese")}
              aria-pressed={i18n.resolvedLanguage === "pt"}
              onClick={() => i18n.changeLanguage("pt")}
            >
              PT
            </button>
          </div>
        </nav>
      </div>

      <CountryMobileNavbar
        accent="var(--brazil-green)"
        backLabel={t("common.backToExplore")}
        homeHref="/country/brazil"
        homeLabel={t("brazil.navigation.home")}
        dialectHref="/country/brazil/dialects"
        dialectLabel={t("brazil.navigation.dialects")}
        languageLabel={t("common.languageLabel")}
        englishLanguageLabel="EN"
        englishLanguageAriaLabel={t("brazil.navigation.switchToEnglish")}
        countryLanguageCode="pt"
        countryLanguageLabel="PT"
        countryLanguageAriaLabel={t("brazil.navigation.switchToPortuguese")}
        pageToolsLabel={t("brazil.navigation.pageTools")}
      />
    </>
  );
}

export default BrazilNavbar;
