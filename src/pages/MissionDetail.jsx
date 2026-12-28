import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import {
  FiArrowLeft,
  FiCheckCircle,
  FiClock,
  FiExternalLink,
  FiTarget,
} from 'react-icons/fi'
import { BsPassport } from 'react-icons/bs'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import MissionQuiz from '../components/MissionQuiz'
import StampBadge from '../components/StampBadge'
import { useExplorer } from '../context/ExplorerContext'
import { CATEGORY_META, getMissionById } from '../data/missions'
import '../styles/mission-detail.css'

function MissionDetail() {
  const { id } = useParams()
  const { t, i18n } = useTranslation()
  const lang = (i18n.resolvedLanguage || i18n.language || 'id').startsWith('id') ? 'id' : 'en'
  const { completedMissions } = useExplorer()

  const mission = getMissionById(id)

  if (!mission) {
    return (
      <div className="app explorer-shell">
        <Navbar />
        <main className="page-container">
          <div className="empty-state">
            <h1>{t('explorer.missions.emptyTitle')}</h1>
            <Link to="/missions" className="btn-primary">
              <FiArrowLeft aria-hidden="true" />
              {t('explorer.missions.backToMissions')}
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const cat = CATEGORY_META[mission.category]
  const completedRecord = completedMissions[mission.id]
  const isCompleted = Boolean(completedRecord)
  const stepList = mission.steps[lang]

  return (
    <div className="app explorer-shell">
      <Navbar />

      <main
        className="page-container mission-detail-page"
        style={{ '--cat-color': cat.color, '--cat-accent': cat.accent }}
      >
        <Link to="/missions" className="back-link">
          <FiArrowLeft aria-hidden="true" />
          {t('explorer.missions.backToMissions')}
        </Link>

        {isCompleted && (
          <section className="completed-banner" role="status">
            <FiCheckCircle aria-hidden="true" />
            <div>
              <strong>{t('explorer.missions.completedBannerTitle')}</strong>
              <p>
                {t('explorer.missions.completedBannerDesc', {
                  pts: mission.points,
                  stamp: mission.stamp.name[lang],
                })}
              </p>
            </div>
            <div className="completed-banner-actions">
              <Link to="/passport" className="btn-primary btn-sm">
                <BsPassport aria-hidden="true" />
                {t('explorer.missions.goToPassport')}
              </Link>
              <Link to="/missions" className="btn-secondary btn-sm">
                {t('explorer.missions.nextMission')}
              </Link>
            </div>
          </section>
        )}

        <div className="mission-detail-layout">
          <div className="mission-detail-main">
            <header className="detail-header">
              <div className="detail-meta-bar">
                <div className="detail-meta-group">
                  <span className="detail-meta-cat">
                    {t(`explorer.categories.${mission.category}`)}
                  </span>
                  <span className="detail-meta-dot" aria-hidden="true">·</span>
                  <span className="detail-meta-diff">
                    {t(`explorer.difficulty.${mission.difficulty}`)}
                  </span>
                </div>
                <div className="detail-meta-group">
                  <span className="detail-meta-duration">
                    <FiClock aria-hidden="true" />
                    {t('explorer.missions.minutes', { min: mission.minutes })}
                  </span>
                  <span className="detail-meta-dot" aria-hidden="true">·</span>
                  <span className="detail-meta-points">
                    {t('explorer.missions.points', { pts: mission.points })}
                  </span>
                </div>
              </div>

              <h1>{mission.title[lang]}</h1>
              <p className="detail-summary">{mission.summary[lang]}</p>
            </header>

            <section className="detail-section">
              <h2>
                <FiTarget aria-hidden="true" />
                {t('explorer.missions.objectivesTitle')}
              </h2>
              <ul className="objectives-list">
                {mission.objectives[lang].map((obj, idx) => (
                  <li key={idx}>
                    <span className="obj-bullet" aria-hidden="true" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-section">
              <h2>{t('explorer.missions.instructionsTitle')}</h2>
              <ol className="instructions-read-list">
                {stepList.map((step, idx) => (
                  <li key={idx}>
                    <span className="inst-num" aria-hidden="true">{idx + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {mission.resource && (
              <section className="detail-section resource-strip">
                <div>
                  <h2>{t('explorer.missions.resourceTitle')}</h2>
                  <p>{t('explorer.missions.resourceDesc')}</p>
                </div>
                <Link to={mission.resource.path} className="btn-secondary btn-sm">
                  {mission.resource.label[lang]}
                  <FiExternalLink aria-hidden="true" />
                </Link>
              </section>
            )}

            <MissionQuiz key={mission.id} missionId={mission.id} lang={lang} />
          </div>

          <aside className="mission-detail-sidebar">
            <div className="stamp-preview-panel">
              <p className="stamp-panel-label">{t('explorer.missions.stampPreview')}</p>
              <StampBadge
                stamp={mission.stamp}
                unlocked={isCompleted}
                lang={lang}
                completedAt={completedRecord?.completedAt}
              />
              <p className="stamp-status-note">
                {isCompleted
                  ? t('explorer.passport.unlockedOn', { date: completedRecord.completedAt })
                  : t('explorer.passport.lockedLabel')}
              </p>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default MissionDetail
