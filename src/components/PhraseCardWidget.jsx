import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiChevronLeft, FiChevronRight, FiRotateCw, FiVolume2 } from 'react-icons/fi'
import { dailyPhrases } from '../data/phrases'

function PhraseCardWidget() {
  const { t, i18n } = useTranslation()
  const lang = (i18n.resolvedLanguage || i18n.language || 'id').startsWith('id') ? 'id' : 'en'
  const [index, setIndex] = useState(
    () => Math.floor(Math.random() * dailyPhrases.length),
  )
  const [flipped, setFlipped] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioError, setAudioError] = useState(false)
  const audioRef = useRef(null)

  const current = dailyPhrases[index]

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      audioRef.current = null
    }
    setIsPlaying(false)
  }

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const goPrev = () => {
    stopAudio()
    setAudioError(false)
    setFlipped(false)
    setIndex((prev) => (prev - 1 + dailyPhrases.length) % dailyPhrases.length)
  }

  const goNext = () => {
    stopAudio()
    setAudioError(false)
    setFlipped(false)
    setIndex((prev) => (prev + 1) % dailyPhrases.length)
  }

  const playPhraseAudio = (event) => {
    event.stopPropagation()
    setAudioError(false)

    if (!current.audio) {
      setAudioError(true)
      return
    }

    stopAudio()

    const src = `${import.meta.env.BASE_URL}${current.audio}`
    const audio = new Audio(src)
    audioRef.current = audio

    audio.addEventListener('ended', () => {
      if (audioRef.current === audio) {
        audioRef.current = null
        setIsPlaying(false)
      }
    })

    audio.addEventListener('error', () => {
      if (audioRef.current === audio) {
        audioRef.current = null
        setIsPlaying(false)
        setAudioError(true)
      }
    })

    setIsPlaying(true)
    audio.play().catch(() => {
      if (audioRef.current === audio) {
        audioRef.current = null
        setIsPlaying(false)
        setAudioError(true)
      }
    })
  }

  return (
    <div className="phrase-widget" style={{ '--phrase-accent': current.accent }}>
      <div className="phrase-widget-top">
        <span className="phrase-counter">
          {t('explorer.phrases.label', { current: index + 1, total: dailyPhrases.length })}
        </span>
        <div className="phrase-lang-badge">
          <span>{current.code}</span>
          {lang === 'id' ? current.languageId : current.language}
        </div>
      </div>

      <button
        type="button"
        className={`phrase-card${flipped ? ' is-flipped' : ''}`}
        onClick={() => setFlipped((prev) => !prev)}
        aria-pressed={flipped}
      >
        {!flipped ? (
          <div className="phrase-card-face">
            <p className="phrase-text">{current.phrase}</p>
            <p className="phrase-pronunciation">
              <span>{t('explorer.phrases.pronunciation')}:</span> {current.pronunciation}
            </p>
            <span className="phrase-flip-hint">
              <FiRotateCw aria-hidden="true" />
              {t('explorer.phrases.flipToDetails')}
            </span>
          </div>
        ) : (
          <div className="phrase-card-face is-back">
            <div className="phrase-detail-block">
              <span>{t('explorer.phrases.meaning')}</span>
              <p>{current.meaning[lang]}</p>
            </div>
            <div className="phrase-detail-block">
              <span>{t('explorer.phrases.usage')}</span>
              <p>{current.usage[lang]}</p>
            </div>
            <span className="phrase-flip-hint">
              <FiRotateCw aria-hidden="true" />
              {t('explorer.phrases.flipToPhrase')}
            </span>
          </div>
        )}
      </button>

      <div className="phrase-controls">
        <button
          type="button"
          className="phrase-icon-btn"
          onClick={goPrev}
          aria-label={t('explorer.phrases.prev')}
        >
          <FiChevronLeft aria-hidden="true" />
        </button>

        <button
          type="button"
          className="phrase-speak-btn"
          onClick={playPhraseAudio}
          aria-busy={isPlaying}
        >
          <FiVolume2 aria-hidden="true" />
          {isPlaying
            ? (lang === 'id' ? 'Memutar…' : 'Playing…')
            : t('explorer.phrases.speak')}
        </button>

        <button
          type="button"
          className="phrase-icon-btn"
          onClick={goNext}
          aria-label={t('explorer.phrases.next')}
        >
          <FiChevronRight aria-hidden="true" />
        </button>
      </div>

      {audioError && (
        <p className="phrase-audio-error" role="status">
          {lang === 'id'
            ? 'Audio untuk ungkapan ini tidak tersedia.'
            : 'Audio for this phrase is unavailable.'}
        </p>
      )}
    </div>
  )
}

export default PhraseCardWidget
