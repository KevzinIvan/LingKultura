import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import { FiArrowLeft, FiHome, FiMessageSquare } from "react-icons/fi";
import { MdOutlineTranslate } from "react-icons/md";
import CountryMobileNavbar from "../../components/CountryMobileNavbar";

function MoroccoNavbar() {
  const { t, i18n } = useTranslation();
  const languages = [
    { code: "en", label: "EN", ariaLabel: t("morocco.navigation.switchToEnglish") },
    { code: "ar", label: "AR", ariaLabel: t("morocco.navigation.switchToArabic") },
    {
      code: "zgh",
      label: "AMZ",
      ariaLabel: t("morocco.navigation.switchToAmazigh"),
    },
  ];

  return (
    <>
      <div className="morocco-navbar">
        <NavLink className="morocco-back-link" to="/explore">
          <FiArrowLeft aria-hidden="true" />
          {t("common.backToExplore")}
        </NavLink>

        <nav
          className="morocco-quick-nav"
          aria-label={t("morocco.navigation.pageTools")}
        >
          <NavLink className="morocco-tool-link" to="/country/morocco" end>
            <FiHome aria-hidden="true" />
            <span>{t("morocco.navigation.home")}</span>
          </NavLink>
          <NavLink className="morocco-tool-link" to="/country/morocco/dialects">
            <FiMessageSquare aria-hidden="true" />
            <span>{t("morocco.navigation.dialects")}</span>
          </NavLink>
          <div
            className="morocco-language-switch"
            role="group"
            aria-label={t("common.languageLabel")}
          >
            <MdOutlineTranslate aria-hidden="true" />
            {languages.map((language, index) => (
              <span className="morocco-language-option" key={language.code}>
                {index > 0 ? <span aria-hidden="true">/</span> : null}
                <button
                  type="button"
                  aria-label={language.ariaLabel}
                  aria-pressed={i18n.resolvedLanguage === language.code}
                  onClick={() => i18n.changeLanguage(language.code)}
                >
                  {language.label}
                </button>
              </span>
            ))}
          </div>
        </nav>
      </div>

      <CountryMobileNavbar
        accent="var(--morocco-red)"
        backLabel={t("common.backToExplore")}
        homeHref="/country/morocco"
        homeLabel={t("morocco.navigation.home")}
        dialectHref="/country/morocco/dialects"
        dialectLabel={t("morocco.navigation.dialects")}
        languageLabel={t("common.languageLabel")}
        englishLanguageLabel="EN"
        englishLanguageAriaLabel={t("morocco.navigation.switchToEnglish")}
        countryLanguageCode="ar"
        countryLanguageLabel="AR"
        countryLanguageAriaLabel={t("morocco.navigation.switchToArabic")}
        additionalLanguageOptions={[
          {
            code: "zgh",
            label: "AMZ",
            ariaLabel: t("morocco.navigation.switchToAmazigh"),
          },
        ]}
        pageToolsLabel={t("morocco.navigation.pageTools")}
      />
    </>
  );
}

export default MoroccoNavbar;
