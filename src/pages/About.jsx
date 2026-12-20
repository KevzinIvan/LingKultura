import { useTranslation } from 'react-i18next'
import {
  FiBookOpen,
  FiGlobe,
  FiMap,
  FiRepeat,
  FiUsers,
} from 'react-icons/fi'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import '../styles/App.css'
import '../styles/About.css'

const teamCreators = [
  {
    name: 'Muhammad Rafi Faizain',
    role: 'Captain & Web Developer',
    description:
      'Leads the team and builds the web experience, bringing ideas to life in the interface.',
  },
  {
    name: 'Kevin Ivander Belva Carlen',
    role: 'Frontend & UI/UX',
    description:
      'Shapes the interface and focuses on making CultureMap clear and enjoyable to use.',
  },
  {
    name: 'Aufa Atqol Atqiya',
    role: 'Visual Asset Research',
    description:
      'Finds and curates imagery for each country to help bring every discovery to life.',
  },
]

function About() {
  const { t } = useTranslation()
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
          <h1 id="about-title">{t('explorer.about.title')}</h1>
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

        <section className="about-team" aria-labelledby="team-creators-title">
          <div className="about-section-heading">
            <FiUsers aria-hidden="true" />
            <h2 id="team-creators-title">{t('explorer.about.teamTitle')}</h2>
          </div>
          <div className="about-team-grid">
            {teamCreators.map((member) => (
              <article className="about-team-card" key={member.name}>
                <h3>{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p>{member.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default About
