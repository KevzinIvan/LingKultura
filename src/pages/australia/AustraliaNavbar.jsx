import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import { FiArrowLeft, FiHome, FiMessageSquare } from "react-icons/fi";
import { MdOutlineTranslate } from "react-icons/md";
import CountryMobileNavbar from "../../components/CountryMobileNavbar";

function AustraliaNavbar() {
  const { t, i18n } = useTranslation();

  return (
    <>
      <div className="australia-navbar">
        <NavLink className="australia-back-link" to="/explore">
          <FiArrowLeft aria-hidden="true" />
          {t("common.backToExplore")}
        </NavLink>

        <nav
          className="australia-quick-nav"
          aria-label={t("australia.navigation.pageTools")}
        >
          <NavLink className="australia-tool-link" to="/country/australia" end>
            <FiHome aria-hidden="true" />
            <span>{t("australia.navigation.home")}</span>
          </NavLink>
          <NavLink
            className="australia-tool-link"
            to="/country/australia/dialects"
          >
            <FiMessageSquare aria-hidden="true" />
            <span>{t("australia.navigation.dialects")}</span>
          </NavLink>
          <div
            className="australia-language-switch"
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
          </div>
        </nav>
      </div>

      <CountryMobileNavbar
        accent="var(--australia-accent)"
        backLabel={t("common.backToExplore")}
        homeHref="/country/australia"
        homeLabel={t("australia.navigation.home")}
        dialectHref="/country/australia/dialects"
        dialectLabel={t("australia.navigation.dialects")}
        languageLabel={t("common.languageLabel")}
        englishLanguageLabel="EN"
        englishLanguageAriaLabel={t("common.switchToEnglish")}
        pageToolsLabel={t("australia.navigation.pageTools")}
      />
    </>
  );
}

export default AustraliaNavbar;
