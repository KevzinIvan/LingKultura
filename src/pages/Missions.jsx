import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import {
  FiArrowRight,
  FiCheck,
  FiRotateCcw,
  FiSearch,
} from 'react-icons/fi'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PhraseCardWidget from '../components/PhraseCardWidget'
import { useExplorer } from '../context/ExplorerContext'
import { CATEGORY_META, MISSION_CATEGORIES, missions } from '../data/missions'
import {
  QUIZ_QUESTIONS_PER_ATTEMPT,
  getQuizByMissionId,
} from '../data/missionQuizzes'
import '../styles/missions.css'

function Missions() {
  const { t, i18n } = useTranslation()
  const lang = (i18n.resolvedLanguage || i18n.language || 'id').startsWith('id') ? 'id' : 'en'
  const { completedMissions, startedMissions, quizDrafts } = useExplorer()

  const [category, setCategory] = useState('all')
  const [difficulty, setDifficulty] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [query, setQuery] = useState('')
  const missionGridScrollRef = useRef(null)
  const missionGridRef = useRef(null)

  const getMissionStatus = useCallback(
    (missionId) => {
      if (completedMissions[missionId]) return 'completed'
      const draftCount = Object.keys(quizDrafts[missionId] || {}).length
      if (startedMissions.includes(missionId) || draftCount > 0) {
        return 'inProgress'
      }
      return 'notStarted'
    },
    [completedMissions, startedMissions, quizDrafts],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return missions.filter((mission) => {
      if (category !== 'all' && mission.category !== category) return false
      if (difficulty !== 'all' && mission.difficulty !== difficulty) return false
      const st = getMissionStatus(mission.id)
      if (statusFilter !== 'all' && st !== statusFilter) return false
      if (!q) return true
      const haystack = [
        mission.title.en,
        mission.title.id,
        mission.summary.en,
        mission.summary.id,
        mission.stamp.name.en,
        mission.stamp.name.id,
        mission.category,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [category, difficulty, statusFilter, query, getMissionStatus])

  useLayoutEffect(() => {
    const scroller = missionGridScrollRef.current
    const grid = missionGridRef.current
    if (!scroller || !grid) return undefined

    const updateMaxHeight = () => {
      const cards = [...grid.children]
      if (cards.length === 0) return

      const gridTop = grid.getBoundingClientRect().top
      const firstRowTop = cards[0].getBoundingClientRect().top
      const secondRowTop =
        cards.find((card) => card.getBoundingClientRect().top > firstRowTop + 1)
          ?.getBoundingClientRect().top ?? firstRowTop
      const secondRowBottom = Math.max(
        ...cards
          .filter(
            (card) =>
              Math.abs(card.getBoundingClientRect().top - secondRowTop) < 1,
          )
          .map((card) => card.getBoundingClientRect().bottom),
      )

      scroller.style.setProperty(
        '--mission-grid-max-height',
        `${Math.ceil(secondRowBottom - gridTop)}px`,
      )
    }

    updateMaxHeight()
    const handleResize = () => window.requestAnimationFrame(updateMaxHeight)
    window.addEventListener('resize', handleResize)

    const resizeObserver = new ResizeObserver(updateMaxHeight)
    resizeObserver.observe(grid)
    for (const card of grid.children) {
      resizeObserver.observe(card)
    }

    return () => {
      window.removeEventListener('resize', handleResize)
      resizeObserver.disconnect()
    }
  }, [filtered, lang])

  const hasActiveFilters =
    category !== 'all' || difficulty !== 'all' || statusFilter !== 'all' || Boolean(query)

  const resetFilters = () => {
    setCategory('all')
    setDifficulty('all')
    setStatusFilter('all')
    setQuery('')
  }

  return (
    <div className="app explorer-shell">
      <Navbar />

      <main className="page-container missions-page">
        <header className="missions-header">
          <h1 id="missions-title">{t('explorer.missions.title')}</h1>
          <p className="page-subtitle">{t('explorer.missions.subtitle')}</p>
        </header>

        <section className="missions-controls" aria-label="Mission filters">
          <div className="category-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={category === 'all'}
              className={`cat-tab${category === 'all' ? ' is-active' : ''}`}
              onClick={() => setCategory('all')}
            >
              {t('explorer.categories.all')}
            </button>
            {MISSION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`cat-tab${category === cat ? ' is-active' : ''}`}
                style={{ '--cat-color': CATEGORY_META[cat].color }}
                onClick={() => setCategory(cat)}
              >
                {t(`explorer.categories.${cat}`)}
              </button>
            ))}
          </div>

          <div className="filter-bar">
            <label className="search-field">
              <FiSearch aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('explorer.missions.searchPlaceholder')}
              />
            </label>

            <select
              aria-label="Filter by difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="all">{t('explorer.difficulty.all')}</option>
              <option value="easy">{t('explorer.difficulty.easy')}</option>
              <option value="medium">{t('explorer.difficulty.medium')}</option>
              <option value="hard">{t('explorer.difficulty.hard')}</option>
            </select>

            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">{t('explorer.status.all')}</option>
              <option value="notStarted">{t('explorer.status.notStarted')}</option>
              <option value="inProgress">{t('explorer.status.inProgress')}</option>
              <option value="completed">{t('explorer.status.completed')}</option>
            </select>

            {hasActiveFilters && (
              <button type="button" className="btn-ghost btn-sm" onClick={resetFilters}>
                <FiRotateCcw aria-hidden="true" />
                {t('explorer.missions.resetFilters')}
              </button>
            )}
          </div>

          <p className="results-count">
            {t('explorer.missions.resultsCount', { count: filtered.length })}
          </p>
        </section>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <h2>{t('explorer.missions.emptyTitle')}</h2>
            <p>{t('explorer.missions.emptyDesc')}</p>
            <button type="button" className="btn-secondary btn-sm" onClick={resetFilters}>
              {t('explorer.missions.resetFilters')}
            </button>
          </div>
        ) : (
          <div
            className="mission-grid-scroll"
            role="region"
            aria-labelledby="missions-title"
            tabIndex={0}
            ref={missionGridScrollRef}
          >
            <div className="mission-grid" ref={missionGridRef}>
              {filtered.map((mission) => {
                const status = getMissionStatus(mission.id)
                const isDone = status === 'completed'
                const stepsDone = Object.keys(quizDrafts[mission.id] || {}).length
                const totalSteps = Math.min(
                  getQuizByMissionId(mission.id).length,
                  QUIZ_QUESTIONS_PER_ATTEMPT,
                )
                const completedSteps = Math.min(stepsDone, totalSteps)

                return (
                  <article
                    key={mission.id}
                    className={`mission-card${isDone ? ' is-done' : ''}`}
                  >
                    <div className="mission-card-top">
                      <span className="mission-cat-label">
                        {t(`explorer.categories.${mission.category}`)}
                      </span>
                      <span className="mission-points-text">
                        {t('explorer.missions.points', { pts: mission.points })}
                      </span>
                    </div>

                    <h2>{mission.title[lang]}</h2>
                    <p>{mission.summary[lang]}</p>

                    <div className="mission-card-footer">
                      <div className="mission-meta-inline">
                        <span>{t('explorer.missions.minutes', { min: mission.minutes })}</span>
                        <span className="mission-meta-dot" aria-hidden="true">·</span>
                        <span>{t(`explorer.difficulty.${mission.difficulty}`)}</span>
                        {status === 'inProgress' && (
                          <>
                            <span className="mission-meta-dot" aria-hidden="true">·</span>
                            <span className="progress-inline">
                              {completedSteps}/{totalSteps}
                            </span>
                          </>
                        )}
                      </div>

                      <Link to={`/missions/${mission.id}`} className="mission-open-link">
                        {isDone ? (
                          <>
                            <FiCheck aria-hidden="true" />
                            {t('explorer.missions.viewStamp')}
                          </>
                        ) : (
                          <>
                            {status === 'inProgress'
                              ? t('explorer.missions.continueMission')
                              : t('explorer.missions.openDetail')}
                            <FiArrowRight aria-hidden="true" />
                          </>
                        )}
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        )}

        <section className="missions-phrase-section">
          <div className="missions-phrase-copy">
            <h2>{t('explorer.home.dailyPhraseTitle')}</h2>
            <p>{t('explorer.home.dailyPhraseSub')}</p>
          </div>
          <div className="missions-phrase-card">
            <PhraseCardWidget />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Missions
