import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router-dom'

function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <NavLink to="/" className="site-footer-logo" aria-label="LingKultura">
            Ling<span>Kultura</span>
          </NavLink>
          <p>{t('explorer.footer.tagline')}</p>
        </div>

        <div className="site-footer-navigation">
          <p className="site-footer-label">{t('explorer.footer.navLabel')}</p>
          <nav className="site-footer-links" aria-label="Footer navigation">
            <NavLink to="/">{t('explorer.nav.home')}</NavLink>
            <NavLink to="/explore">{t('explorer.nav.explore')}</NavLink>
            <NavLink to="/missions">{t('explorer.nav.missions')}</NavLink>
            <NavLink to="/passport">{t('explorer.nav.passport')}</NavLink>
            <NavLink to="/about">{t('explorer.nav.about')}</NavLink>
          </nav>
        </div>
      </div>

      <div className="site-footer-bottom">
        <p>{t('explorer.footer.rights', { year: new Date().getFullYear() })}</p>
        <p>{t('explorer.footer.motto')}</p>
      </div>
    </footer>
  )
}

export default Footer
