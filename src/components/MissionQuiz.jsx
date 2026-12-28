import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiCheck, FiRotateCcw, FiX } from 'react-icons/fi'
import {
  PASSING_SCORE,
  getRandomQuizQuestions,
} from '../data/missionQuizzes'
import { useExplorer } from '../context/ExplorerContext'

const LETTERS = ['A', 'B', 'C', 'D']

function MissionQuiz({ missionId, lang }) {
  const { t } = useTranslation()
  const {
    quizDrafts,
    quizResults,
    completedMissions,
    setQuizAnswer,
    beginMissionQuizAttempt,
    submitMissionQuiz,
    resetMissionQuiz,
  } = useExplorer()

  const [questions, setQuestions] = useState(() =>
    getRandomQuizQuestions(missionId),
  )
  const [hasSubmittedAttempt, setHasSubmittedAttempt] = useState(false)
  const draft = quizDrafts[missionId] || {}
  const result = hasSubmittedAttempt ? quizResults[missionId] || null : null
  const isCompleted = Boolean(completedMissions[missionId])

  useEffect(() => {
    beginMissionQuizAttempt(missionId)
  }, [beginMissionQuizAttempt, missionId])

  if (questions.length === 0) return null

  const answeredCount = questions.filter((q) => typeof draft[q.id] === 'number').length
  const allAnswered = answeredCount === questions.length

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!allAnswered) return
    submitMissionQuiz(
      missionId,
      questions.map((question) => question.id),
    )
    setHasSubmittedAttempt(true)
  }

  const startNewAttempt = () => {
    resetMissionQuiz(missionId)
    setHasSubmittedAttempt(false)
    setQuestions(getRandomQuizQuestions(missionId))
  }

  return (
    <section className="detail-panel quiz-panel" aria-labelledby="quiz-heading">
      <div className="quiz-head">
        <div>
          <h2 id="quiz-heading">{t('explorer.quiz.title')}</h2>
          <p className="quiz-subtitle">
            {t('explorer.quiz.subtitle', { score: PASSING_SCORE })}
          </p>
        </div>
        <span className="quiz-progress-text">
          {result
            ? `${result.score}%`
            : t('explorer.quiz.answered', { done: answeredCount, total: questions.length })}
        </span>
      </div>

      {result && (
        <div
          className={`quiz-result-banner${result.passed ? ' is-pass' : ' is-fail'}`}
          role="status"
        >
          <div>
            <strong>
              {result.passed
                ? t('explorer.quiz.passTitle', {
                    score: result.score,
                    correct: result.correctCount,
                    total: result.totalQuestions,
                  })
                : t('explorer.quiz.failTitle', {
                    score: result.score,
                    correct: result.correctCount,
                    total: result.totalQuestions,
                  })}
            </strong>
            <p>
              {result.passed
                ? isCompleted
                  ? t('explorer.quiz.passNoteAlreadyDone')
                  : t('explorer.quiz.passNote')
                : t('explorer.quiz.failNote', { min: PASSING_SCORE })}
            </p>
          </div>
          <button
            type="button"
            className="btn-secondary btn-sm"
            onClick={startNewAttempt}
          >
            <FiRotateCcw aria-hidden="true" />
            {result.passed ? t('explorer.quiz.practiceAgain') : t('explorer.quiz.retryButton')}
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="quiz-form">
        <ol className="quiz-list">
          {questions.map((question, qIndex) => {
            const selected = result ? result.answers[question.id] : draft[question.id]
            const isCorrect = result && selected === question.answer

            return (
              <li key={question.id} className="quiz-question">
                <p className="quiz-prompt">
                  <span className="quiz-qnum">{qIndex + 1}.</span> {question.prompt[lang]}
                </p>

                <div
                  className="quiz-options"
                  role="radiogroup"
                  aria-label={question.prompt[lang]}
                >
                  {question.options[lang].map((optionText, optIdx) => {
                    const isSelected = selected === optIdx
                    const showCorrect = result && optIdx === question.answer
                    const showWrong = result && isSelected && optIdx !== question.answer

                    let stateClass = ''
                    if (showCorrect) stateClass = ' is-correct'
                    else if (showWrong) stateClass = ' is-wrong'
                    else if (isSelected) stateClass = ' is-selected'

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        disabled={Boolean(result)}
                        className={`quiz-option${stateClass}`}
                        onClick={() => setQuizAnswer(missionId, question.id, optIdx)}
                      >
                        <span className="quiz-letter" aria-hidden="true">
                          {LETTERS[optIdx]}
                        </span>
                        <span className="quiz-opt-text">{optionText}</span>
                        {showCorrect && <FiCheck className="quiz-opt-icon" aria-hidden="true" />}
                        {showWrong && <FiX className="quiz-opt-icon" aria-hidden="true" />}
                      </button>
                    )
                  })}
                </div>

                {result && (
                  <p className={`quiz-explanation${isCorrect ? ' is-correct' : ' is-wrong'}`}>
                    <strong>
                      {isCorrect
                        ? t('explorer.quiz.correctLabel')
                        : t('explorer.quiz.incorrectLabel', {
                            letter: LETTERS[question.answer],
                          })}
                    </strong>{' '}
                    {question.explanation[lang]}
                  </p>
                )}
              </li>
            )
          })}
        </ol>

        {!result && (
          <div className="quiz-submit-row">
            <button
              type="submit"
              className="btn-primary"
              disabled={!allAnswered}
            >
              {t('explorer.quiz.submitButton')}
            </button>
            {!allAnswered && (
              <p className="complete-hint">
                {t('explorer.quiz.answerAllHint')}
              </p>
            )}
          </div>
        )}
      </form>
    </section>
  )
}

export default MissionQuiz
