import {
  FiAward,
  FiBookOpen,
  FiCompass,
  FiCpu,
  FiFeather,
  FiFlag,
  FiGlobe,
  FiHeart,
  FiLock,
  FiMessageSquare,
  FiShield,
  FiSun,
  FiUsers,
} from 'react-icons/fi'

const ICON_MAP = {
  globe: FiGlobe,
  shield: FiShield,
  cpu: FiCpu,
  message: FiMessageSquare,
  book: FiBookOpen,
  feather: FiFeather,
  sun: FiSun,
  compass: FiCompass,
  award: FiAward,
  users: FiUsers,
  heart: FiHeart,
  flag: FiFlag,
}

function StampBadge({ stamp, unlocked, lang = 'en', completedAt, compact = false }) {
  const Icon = ICON_MAP[stamp.icon] || FiAward
  const stampName = stamp.name[lang] || stamp.name.en

  return (
    <div
      className={`stamp-badge${unlocked ? ' is-unlocked' : ' is-locked'}${compact ? ' is-compact' : ''}`}
      style={{ '--stamp-color': stamp.color }}
    >
      <div className="stamp-ring">
        <span className="stamp-code">{stamp.code}</span>
        <div className="stamp-icon-wrap" aria-hidden="true">
          {unlocked ? <Icon /> : <FiLock />}
        </div>
        <span className="stamp-region">{stamp.region}</span>
      </div>
      {!compact && (
        <div className="stamp-meta">
          <strong>{stampName}</strong>
          {unlocked && completedAt ? (
            <span className="stamp-date">{completedAt}</span>
          ) : null}
        </div>
      )}
    </div>
  )
}

export default StampBadge
