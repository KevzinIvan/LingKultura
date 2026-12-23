import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import {
  FiArrowLeft,
  FiHome,
  FiMessageSquare,
} from "react-icons/fi";
import { MdOutlineTranslate } from "react-icons/md";
import CountryMobileNavbar from "../../components/CountryMobileNavbar";
import "../../styles/korea/Korea-navbar.css";

function KoreaNavbar() {
  const { t, i18n } = useTranslation();

  return (
    <>
      <div className="korea-navbar">
        <NavLink className="korea-back-link" to="/explore">
          <FiArrowLeft aria-hidden="true" />
          {t("common.backToExplore")}
        </NavLink>

        <nav className="korea-quick-nav" aria-label={t("common.koreaPageTools")}>
          <NavLink className="korea-tool-link" to="/country/korea" end>
            <FiHome aria-hidden="true" />
            <span>{t("common.koreaHome")}</span>
          </NavLink>
          <NavLink className="korea-tool-link" to="/country/korea/dialects">
            <FiMessageSquare aria-hidden="true" />
            <span>{t("common.dialects")}</span>
          </NavLink>
          <div
            className="korea-language-switch"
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
              aria-label={t("common.switchToKorean")}
              aria-pressed={i18n.resolvedLanguage === "kr"}
              onClick={() => i18n.changeLanguage("kr")}
            >
              KR
            </button>
          </div>
        </nav>
      </div>
      <CountryMobileNavbar
        accent="var(--korea-sky)"
        backLabel={t("common.backToExplore")}
        homeHref="/country/korea"
        homeLabel={t("common.koreaHome")}
        dialectHref="/country/korea/dialects"
        dialectLabel={t("common.dialects")}
        languageLabel={t("common.languageLabel")}
        englishLanguageLabel="EN"
        englishLanguageAriaLabel={t("common.switchToEnglish")}
        countryLanguageCode="kr"
        countryLanguageLabel="KR"
        countryLanguageAriaLabel={t("common.switchToKorean")}
        pageToolsLabel={t("common.koreaPageTools")}
      />
    </>
  );
}

export default KoreaNavbar;
