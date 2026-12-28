import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { FiEdit2 } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import StampBadge from '../components/StampBadge'
import { useExplorer } from '../context/ExplorerContext'
import { MISSION_CATEGORIES, missions } from '../data/missions'
import '../styles/Passport.css'

function Passport() {
  const { t, i18n } = useTranslation()
  const lang = (i18n.resolvedLanguage || i18n.language || 'id').startsWith('id') ? 'id' : 'en'
  const {
    profile,
    totalPoints,
    completedCount,
    totalMissions,
    completionPercent,
    completedMissions,
    categoryStats,
    setProfileModalOpen,
  } = useExplorer()

  const profileName = profile.name?.trim() || 'Explorer'
  const profileInitial = Array.from(profile.name?.trim() || '')[0]?.toUpperCase() || 'K'
  const profileSchool = typeof profile.school === 'string' ? profile.school.trim() : ''
  const profileLocation = typeof profile.location === 'string' ? profile.location.trim() : ''
  const profileInterest = MISSION_CATEGORIES.includes(profile.interest)
    ? t(`explorer.categories.${profile.interest}`)
    : ''

  return (
    <div className="app explorer-shell">
      <Navbar />

      <main className="page-container passport-page">
        <header className="passport-header">
          <h1>{t('explorer.passport.title')}</h1>
          <p className="page-subtitle">{t('explorer.passport.subtitle')}</p>
        </header>

        {/* 1. CLEAN PROFILE SUMMARY */}
        <section className="passport-profile" aria-label={t('explorer.profile.title')}>
          <div className="passport-profile-left">
            <div className="passport-avatar" aria-hidden="true">
              {profileInitial}
            </div>
            <div className="passport-profile-info">
              <h2>{profileName}</h2>
              <p className="passport-description">
                {t('explorer.passport.profileDescriptor')}
              </p>
            </div>
          </div>

          <div className="passport-profile-right">
            <dl className="passport-inline-stats">
              <div>
                <dt>{t('explorer.passport.totalPoints')}</dt>
                <dd>{totalPoints}</dd>
              </div>
              <div>
                <dt>{t('explorer.passport.missionsCompleted')}</dt>
                <dd>
                  {completedCount}
                  <span>/{totalMissions}</span>
                </dd>
              </div>
            </dl>

            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => setProfileModalOpen(true)}
            >
              <FiEdit2 aria-hidden="true" />
              {t('explorer.passport.editProfile')}
            </button>
          </div>

          <dl className="passport-profile-details">
            {profileSchool && (
              <div>
                <dt>{t('explorer.profile.schoolDisplayLabel')}</dt>
                <dd>{profileSchool}</dd>
              </div>
            )}
            {profileLocation && (
              <div>
                <dt>{t('explorer.profile.locationLabel')}</dt>
                <dd>{profileLocation}</dd>
              </div>
            )}
            {profileInterest && (
              <div>
                <dt>{t('explorer.profile.roleLabel')}</dt>
                <dd>{profileInterest}</dd>
              </div>
            )}
          </dl>
        </section>

        {/* 2. PROGRESS OVERVIEW */}
        <section className="passport-progress-section">
          <div className="passport-overall-head">
            <h2>{t('explorer.passport.overallProgress')}</h2>
            <strong>{completionPercent}%</strong>
          </div>

          <div
            className="passport-track"
            role="progressbar"
            aria-valuenow={completionPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="passport-fill"
              style={{ width: `${completionPercent}%` }}
            />
          </div>

          <ul className="passport-cat-list">
            {MISSION_CATEGORIES.map((category) => {
              const stat = categoryStats[category]
              return (
                <li key={category} className="passport-cat-row">
                  <span className="passport-cat-name">
                    {t(`explorer.categories.${category}`)}
                  </span>
                  <div className="passport-cat-track" aria-hidden="true">
                    <div
                      className="passport-cat-fill"
                      style={{ width: `${stat.percent}%` }}
                    />
                  </div>
                  <span className="passport-cat-count">
                    {stat.completed}/{stat.total}
                  </span>
                </li>
              )
            })}
          </ul>
        </section>

        {/* 3. ACHIEVEMENT STAMPS COLLECTION */}
        <section className="passport-stamps-section">
          <div className="passport-stamps-head">
            <h2>{t('explorer.passport.stampsTitle')}</h2>
            <p>{t('explorer.passport.stampsSubtitle')}</p>
          </div>

          <div className="stamps-collection">
            {missions.map((mission) => {
              const record = completedMissions[mission.id]
              const unlocked = Boolean(record)
              return (
                <Link
                  key={mission.id}
                  to={`/missions/${mission.id}`}
                  className={`stamp-item${unlocked ? ' is-unlocked' : ' is-locked'}`}
                  title={mission.title[lang]}
                >
                  <StampBadge
                    stamp={mission.stamp}
                    unlocked={unlocked}
                    lang={lang}
                    compact
                  />
                  <span className="stamp-item-name">
                    {mission.stamp.name[lang]}
                  </span>
                  {unlocked && (
                    <span className="stamp-item-date">{record.completedAt}</span>
                  )}
                </Link>
              )
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Passport
