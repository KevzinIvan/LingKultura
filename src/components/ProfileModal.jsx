import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiCheck, FiX } from 'react-icons/fi'
import { useExplorer } from '../context/ExplorerContext'
import { MISSION_CATEGORIES } from '../data/missions'

const AVATARS = ['🧭', '🌏', '🚀', '📚', '🎨', '🤝']

function ProfileModalForm({ profile, onClose, onSave }) {
  const { t } = useTranslation()
  const [name, setName] = useState(profile.name)
  const [school, setSchool] = useState(profile.school)
  const [location, setLocation] = useState(profile.location)
  const [avatar, setAvatar] = useState(profile.avatar)
  const [interest, setInterest] = useState(profile.interest)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const handleSubmit = (event) => {
    event.preventDefault()
    onSave({
      name: name.trim() || 'Explorer',
      school: school.trim() || 'Young Explorers Network',
      location: location.trim() || 'Indonesia',
      avatar,
      interest,
    })
    onClose()
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <h2 id="profile-modal-title">{t('explorer.profile.title')}</h2>
            <p>{t('explorer.profile.subtitle')}</p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label={t('explorer.profile.cancel')}
          >
            <FiX aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="profile-form">
          <div className="form-field">
            <label htmlFor="explorer-name">{t('explorer.profile.nameLabel')}</label>
            <input
              id="explorer-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('explorer.profile.namePlaceholder')}
              maxLength={40}
            />
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="explorer-school">{t('explorer.profile.schoolLabel')}</label>
              <input
                id="explorer-school"
                type="text"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                placeholder={t('explorer.profile.schoolPlaceholder')}
                maxLength={50}
              />
            </div>

            <div className="form-field">
              <label htmlFor="explorer-location">{t('explorer.profile.locationLabel')}</label>
              <input
                id="explorer-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={t('explorer.profile.locationPlaceholder')}
                maxLength={40}
              />
            </div>
          </div>

          <div className="form-field">
            <span>{t('explorer.profile.avatarLabel')}</span>
            <div className="avatar-picker">
              {AVATARS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`avatar-option${avatar === item ? ' is-selected' : ''}`}
                  aria-pressed={avatar === item}
                  onClick={() => setAvatar(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="explorer-interest">{t('explorer.profile.roleLabel')}</label>
            <select
              id="explorer-interest"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
            >
              {MISSION_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {t(`explorer.categories.${cat}`)}
                </option>
              ))}
            </select>
          </div>

          <p className="profile-local-note">{t('explorer.profile.savedNote')}</p>

          <div className="modal-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
            >
              {t('explorer.profile.cancel')}
            </button>
            <button type="submit" className="btn-primary">
              <FiCheck aria-hidden="true" />
              {t('explorer.profile.save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function ProfileModal() {
  const { profile, profileModalOpen, setProfileModalOpen, updateProfile } = useExplorer()

  if (!profileModalOpen) return null

  return (
    <ProfileModalForm
      profile={profile}
      onClose={() => setProfileModalOpen(false)}
      onSave={updateProfile}
    />
  )
}

export default ProfileModal
