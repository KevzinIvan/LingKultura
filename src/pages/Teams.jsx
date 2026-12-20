import { useTranslation } from 'react-i18next'
import { FiCheck } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useExplorer } from '../context/ExplorerContext'
import '../styles/Teams.css'

function Teams() {
  const { t } = useTranslation()
  const { joinedTeamId, leaderboard, joinTeam } = useExplorer()

  return (
    <div className="app explorer-shell">
      <Navbar />

      <main className="page-container teams-page">
        <header className="teams-header">
          <h1>{t('explorer.teams.title')}</h1>
          <p className="page-subtitle">{t('explorer.teams.subtitle')}</p>
        </header>

        {/* 1. SIMPLE LEADERBOARD */}
        <section className="leaderboard-section">
          <h2>{t('explorer.teams.leaderboardTitle')}</h2>

          <div className="leaderboard-table-wrap">
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th className="col-rank">{t('explorer.teams.rank')}</th>
                  <th>{t('explorer.teams.team')}</th>
                  <th className="col-num">{t('explorer.teams.members')}</th>
                  <th className="col-num">{t('explorer.teams.points')}</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((team) => (
                  <tr
                    key={team.id}
                    className={team.isUserTeam ? 'is-user-team' : ''}
                  >
                    <td className="col-rank">#{team.rank}</td>
                    <td className="col-team">
                      <span>{team.name}</span>
                      {team.isUserTeam && (
                        <small className="user-team-tag">
                          {t('explorer.teams.youBadge')}
                        </small>
                      )}
                    </td>
                    <td className="col-num">{team.memberCount}</td>
                    <td className="col-num col-points">{team.totalPoints}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. AVAILABLE TEAMS */}
        <section className="teams-directory">
          <h2>{t('explorer.teams.directoryTitle')}</h2>

          <div className="teams-grid">
            {leaderboard.map((team) => {
              const isJoined = joinedTeamId === team.id
              return (
                <article
                  key={team.id}
                  className={`team-card${isJoined ? ' is-joined' : ''}`}
                >
                  <div className="team-card-info">
                    <h3>{team.name}</h3>
                    <p>
                      {team.totalPoints} {t('explorer.nav.points')}
                      {' · '}
                      {team.memberCount} {t('explorer.teams.members').toLowerCase()}
                    </p>
                  </div>

                  <div className="team-card-actions">
                    {isJoined ? (
                      <>
                        <span className="joined-label">
                          <FiCheck aria-hidden="true" />
                          {t('explorer.teams.joinedButton')}
                        </span>
                        <button
                          type="button"
                          className="leave-link-btn"
                          onClick={() => joinTeam(null)}
                        >
                          {t('explorer.teams.leaveButton')}
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        className="btn-secondary btn-sm"
                        onClick={() => joinTeam(team.id)}
                      >
                        {joinedTeamId
                          ? t('explorer.teams.switchButton')
                          : t('explorer.teams.joinButton')}
                      </button>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Teams
