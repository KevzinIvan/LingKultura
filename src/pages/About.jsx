import { useTranslation } from 'react-i18next'
import {
  FiBookOpen,
  FiCompass,
  FiGlobe,
  FiMap,
  FiRepeat,
  FiTarget,
  FiUsers,
} from 'react-icons/fi'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import rafiImage from '../assets/Team/Rafi.jpeg'
import kevinImage from '../assets/Team/Kevin.jpeg'
import aufaImage from '../assets/Team/Aufa.jpeg'
import '../styles/app.css'
import '../styles/about.css'

const teamCreators = [
  {
    name: 'Muhammad Rafi Faizain',
    role: 'explorer.about.team.captain.role',
    description: 'explorer.about.team.captain.description',
    image: rafiImage,
    imagePosition: 'center 60%',
  },
  {
    name: 'Kevin Ivander Belva Carlen',
    role: 'explorer.about.team.frontend.role',
    description: 'explorer.about.team.frontend.description',
    image: kevinImage,
    imagePosition: 'center top',
  },
  {
    name: 'Aufa Atqol Atqiya',
    role: 'explorer.about.team.visualAssets.role',
    description: 'explorer.about.team.visualAssets.description',
    image: aufaImage,
    imagePosition: 'center 50%',
  },
]

function About() {
  const { t } = useTranslation()
  const aboutTitle = t('explorer.about.title')
  const lingkulturaIndex = aboutTitle.indexOf('LingKultura')
  const features = [
    {
      icon: FiGlobe,
      title: t('explorer.about.features.globe.title'),
      description: t('explorer.about.features.globe.desc'),
    },
    {
      icon: FiBookOpen,
      title: t('explorer.about.features.culture.title'),
      description: t('explorer.about.features.culture.desc'),
    },
    {
      icon: FiRepeat,
      title: t('explorer.about.features.language.title'),
      description: t('explorer.about.features.language.desc'),
    },
  ]

  return (
    <div className="app explorer-shell about-page">
      <Navbar />

      <main className="about-content">
        <section className="about-intro" aria-labelledby="about-title">
          <span className="about-intro-badge">
            <FiGlobe aria-hidden="true" />
            {t('explorer.about.badge')}
          </span>
          <h1 id="about-title">
            {lingkulturaIndex === -1 ? (
              aboutTitle
            ) : (
              <>
                {aboutTitle.slice(0, lingkulturaIndex)}
                <span>LingKultura</span>
                {aboutTitle.slice(lingkulturaIndex + 'LingKultura'.length)}
              </>
            )}
          </h1>
          <p>{t('explorer.about.subtitle')}</p>
        </section>

        <section className="about-features" aria-labelledby="about-features-title">
          <div className="about-section-heading">
            <FiMap aria-hidden="true" />
            <h2 id="about-features-title">{t('explorer.about.featuresTitle')}</h2>
          </div>
          <div className="about-feature-grid">
            {features.map(({ icon: Icon, title, description }) => (
              <article className="about-feature-card" key={title}>
                <span className="about-feature-icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-pillars" aria-label={t('explorer.about.pillarsTitle')}>
          <article className="about-pillar-card">
            <span className="about-pillar-icon">
              <FiCompass aria-hidden="true" />
            </span>
            <h2>{t('explorer.about.visionTitle')}</h2>
            <p>{t('explorer.about.vision')}</p>
          </article>
          <article className="about-pillar-card">
            <span className="about-pillar-icon">
              <FiTarget aria-hidden="true" />
            </span>
            <h2>{t('explorer.about.missionTitle')}</h2>
            <p>{t('explorer.about.mission')}</p>
          </article>
        </section>

        <section className="about-team" aria-labelledby="team-creators-title">
          <div className="about-section-heading">
            <FiUsers aria-hidden="true" />
            <h2 id="team-creators-title">{t('explorer.about.teamTitle')}</h2>
          </div>
          <p className="about-team-subtitle">{t('explorer.about.teamSubtitle')}</p>
          <div className="about-team-grid">
            {teamCreators.map((member) => (
              <article className="about-team-card" key={member.name}>
                {member.image ? (
                  <img
                    className="about-team-avatar"
                    src={member.image}
                    alt={member.name}
                    style={{ objectPosition: member.imagePosition }}
                  />
                ) : (
                  <div className="about-team-avatar" aria-hidden="true" />
                )}
                <h3>{member.name}</h3>
                <p className="about-team-role">{t(member.role)}</p>
                <p className="about-team-description">{t(member.description)}</p>
              </article>
            ))}
          </div>
        </section>

        <figure className="about-quote">
          <blockquote>{t('explorer.about.quote')}</blockquote>
          <figcaption>{t('explorer.about.quoteAttribution')}</figcaption>
        </figure>
      </main>

      <Footer />
    </div>
  )
}

export default About
