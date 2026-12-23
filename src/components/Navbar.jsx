
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router-dom'
import {
  FiGlobe,
  FiHome,
  FiInfo,
  FiMenu,
  FiTarget,
  FiX,
} from 'react-icons/fi'
import { BsPassport } from 'react-icons/bs'
import { MdOutlineTranslate } from 'react-icons/md'

function Navbar() {
  const { t, i18n } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)

  const currentLang = (i18n.resolvedLanguage || i18n.language || 'id').startsWith('id')
    ? 'id'
    : 'en'

  const toggleLanguage = (lang) => {
    i18n.changeLanguage(lang)
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink
          to="/"
          className="logo"
          aria-label="LingKultura"
          onClick={closeMenu}
        >
          <img
            className="logo-mark"
            src={`${import.meta.env.BASE_URL}favicon.svg`}
            alt=""
            aria-hidden="true"
          />

          <span className="logo-wordmark">
            Ling<span>Kultura</span>
          </span>
        </NavLink>

        <nav
          className={`nav-links${menuOpen ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          <NavLink to="/" end onClick={closeMenu}>
            <FiHome aria-hidden="true" />
            <span>{t('explorer.nav.home')}</span>
          </NavLink>

          <NavLink to="/explore" onClick={closeMenu}>
            <FiGlobe aria-hidden="true" />
            <span>{t('explorer.nav.explore')}</span>
          </NavLink>

          <NavLink to="/missions" onClick={closeMenu}>
            <FiTarget aria-hidden="true" />
            <span>{t('explorer.nav.missions')}</span>
          </NavLink>

          <NavLink to="/passport" onClick={closeMenu}>
            <BsPassport aria-hidden="true" />
            <span>{t('explorer.nav.passport')}</span>
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            <FiInfo aria-hidden="true" />
            <span>{t('explorer.nav.about')}</span>
          </NavLink>
        </nav>

        <div className="navbar-actions">
          <div
            className="lang-toggle"
            role="group"
            aria-label={t('explorer.nav.switchLang')}
          >
            <MdOutlineTranslate aria-hidden="true" />

            <button
              type="button"
              className={currentLang === 'id' ? 'is-active' : ''}
              aria-pressed={currentLang === 'id'}
              onClick={() => toggleLanguage('id')}
            >
              ID
            </button>

            <button
              type="button"
              className={currentLang === 'en' ? 'is-active' : ''}
              aria-pressed={currentLang === 'en'}
              onClick={() => toggleLanguage('en')}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="nav-menu-toggle"
            aria-label={t('explorer.nav.menu')}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
