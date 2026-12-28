import { Fragment, useState } from "react";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import {
  FiArrowLeft,
  FiHome,
  FiMenu,
  FiMessageSquare,
  FiX,
} from "react-icons/fi";
import { MdOutlineTranslate } from "react-icons/md";
import "../styles/country-mobile-navbar.css";

function CountryMobileNavbar({
  accent,
  backLabel,
  homeHref,
  homeLabel,
  dialectHref,
  dialectLabel,
  languageLabel,
  englishLanguageLabel,
  englishLanguageAriaLabel,
  countryLanguageCode,
  countryLanguageLabel,
  countryLanguageAriaLabel,
  additionalLanguageOptions = [],
  pageToolsLabel,
}) {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const currentLanguage = i18n.resolvedLanguage || i18n.language;
  const languageOptions = [
    {
      code: "en",
      label: englishLanguageLabel,
      ariaLabel: englishLanguageAriaLabel,
    },
    ...(countryLanguageCode
      ? [
          {
            code: countryLanguageCode,
            label: countryLanguageLabel,
            ariaLabel: countryLanguageAriaLabel,
          },
        ]
      : []),
    ...additionalLanguageOptions,
  ];

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div
      className="country-mobile-navbar"
      style={{ "--country-mobile-accent": accent }}
    >
      <header className="country-mobile-header">
        <NavLink className="country-mobile-back-link" to="/explore">
          <FiArrowLeft aria-hidden="true" />
          <span>{backLabel}</span>
        </NavLink>

        <div className="country-mobile-actions">
          <div
            className="country-mobile-language-switch"
            role="group"
            aria-label={languageLabel}
          >
            <MdOutlineTranslate aria-hidden="true" />
            {languageOptions.map((language, index) => (
              <Fragment key={language.code}>
                {index > 0 ? <span aria-hidden="true">/</span> : null}
                <button
                  type="button"
                  aria-label={language.ariaLabel}
                  aria-pressed={currentLanguage === language.code}
                  className={
                    currentLanguage === language.code ? "is-active" : ""
                  }
                  onClick={() => changeLanguage(language.code)}
                >
                  {language.label}
                </button>
              </Fragment>
            ))}
          </div>

          <button
            className="country-mobile-menu-toggle"
            type="button"
            aria-label={t("explorer.nav.menu")}
            aria-controls="country-mobile-menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </header>

      <nav
        id="country-mobile-menu"
        className={`country-mobile-menu${menuOpen ? " is-open" : ""}`}
        aria-label={pageToolsLabel}
        aria-hidden={!menuOpen}
      >
        <NavLink to={homeHref} end onClick={closeMenu}>
          <FiHome aria-hidden="true" />
          <span>{homeLabel}</span>
        </NavLink>
        <NavLink to={dialectHref} onClick={closeMenu}>
          <FiMessageSquare aria-hidden="true" />
          <span>{dialectLabel}</span>
        </NavLink>
      </nav>
    </div>
  );
}

export default CountryMobileNavbar;
