import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { useApp } from '../context/AppContext'
import './Reflection.css'

export default function Reflection() {
  const { state, dispatch } = useApp()
  const navigate = useNavigate()
  const challenge = state.challenges.active

  const [step, setStep] = useState(0)
  const [emotionalBefore, setEmotionalBefore] = useState(5)
  const [emotionalAfter, setEmotionalAfter] = useState(5)
  const [selfRating, setSelfRating] = useState(3)
  const [responses, setResponses] = useState(['', '', ''])
  const [showSuccess, setShowSuccess] = useState(false)

  if (!challenge) {
    navigate('/')
    return null
  }

  function updateResponse(idx, text) {
    setResponses((prev) => prev.map((r, i) => (i === idx ? text : r)))
  }

  function handleSubmit() {
    dispatch({
      type: 'COMPLETE_CHALLENGE',
      payload: {
        challengeId: challenge.id,
        reflection: {
          emotionalBefore,
          emotionalAfter,
          selfRating,
          responses,
          tier: 'Standard',
        },
      },
    })
    setShowSuccess(true)
  }

  if (showSuccess) {
    return (
      <div className="page reflection reflection--success">
        <div className="reflection__success animate-slide-up">
          <div className="reflection__success-icon">
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
              <circle cx="36" cy="36" r="36" fill="var(--primary)" />
              <path
                d="M22 36 L32 46 L50 28"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h2>Challenge Complete</h2>
          <p className="reflection__success-title">{challenge.title}</p>
          <div className="reflection__reward">
            <span className="reflection__reward-xp">+{challenge.xp_reward} XP</span>
            <span className="reflection__reward-text">earned</span>
          </div>
          <p className="reflection__success-msg">
            Every rep counts. You just strengthened a real skill.
          </p>
          <button
            className="reflection__done-btn"
            onClick={() => navigate('/')}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page reflection">
      <header className="page-header">
        <button className="icon-btn" onClick={() => navigate('/challenge')}>
          <ChevronLeft size={24} />
        </button>
        <span className="reflection__step-label">
          Debrief {step + 1}/3
        </span>
        <div style={{ width: 44 }} />
      </header>

      <div className="reflection__progress-bar">
        <div
          className="reflection__progress-fill"
          style={{ width: `${((step + 1) / 3) * 100}%` }}
        />
      </div>

      {step === 0 && (
        <div className="reflection__panel animate-in">
          <h2 className="reflection__question">How did you feel before attempting?</h2>
          <div className="reflection__slider-container">
            <span className="reflection__slider-label">Anxious</span>
            <input
              type="range"
              min="1"
              max="10"
              value={emotionalBefore}
              onChange={(e) => setEmotionalBefore(Number(e.target.value))}
              className="reflection__slider"
            />
            <span className="reflection__slider-label">Confident</span>
          </div>
          <div className="reflection__slider-value">{emotionalBefore}/10</div>

          <h2 className="reflection__question" style={{ marginTop: 32 }}>
            How do you feel now?
          </h2>
          <div className="reflection__slider-container">
            <span className="reflection__slider-label">Worse</span>
            <input
              type="range"
              min="1"
              max="10"
              value={emotionalAfter}
              onChange={(e) => setEmotionalAfter(Number(e.target.value))}
              className="reflection__slider"
            />
            <span className="reflection__slider-label">Better</span>
          </div>
          <div className="reflection__slider-value">{emotionalAfter}/10</div>

          <h2 className="reflection__question" style={{ marginTop: 32 }}>
            How would you rate your execution?
          </h2>
          <div className="reflection__rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                className={`reflection__star ${selfRating >= n ? 'reflection__star--active' : ''}`}
                onClick={() => setSelfRating(n)}
              >
                ★
              </button>
            ))}
          </div>

          <button className="reflection__next-btn" onClick={() => setStep(1)}>
            Continue
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="reflection__panel animate-in">
          <h2 className="reflection__question">Reflection</h2>
          <p className="reflection__hint">Take 90 seconds. Be honest with yourself.</p>
          {challenge.reflection_prompts.map((prompt, i) => (
            <div key={i} className="reflection__prompt-group">
              <label className="reflection__prompt">{prompt}</label>
              <textarea
                className="reflection__textarea"
                rows={3}
                value={responses[i]}
                onChange={(e) => updateResponse(i, e.target.value)}
                placeholder="Your thoughts..."
              />
            </div>
          ))}
          <button className="reflection__next-btn" onClick={() => setStep(2)}>
            Continue
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="reflection__panel animate-in">
          <h2 className="reflection__question">Ready to submit?</h2>
          <div className="reflection__summary">
            <div className="reflection__summary-row">
              <span>Emotional shift</span>
              <span className={emotionalAfter > emotionalBefore ? 'text-green' : ''}>
                {emotionalBefore} → {emotionalAfter}
              </span>
            </div>
            <div className="reflection__summary-row">
              <span>Self-rating</span>
              <span>{'★'.repeat(selfRating)}{'☆'.repeat(5 - selfRating)}</span>
            </div>
            <div className="reflection__summary-row">
              <span>Reflections written</span>
              <span>{responses.filter((r) => r.trim()).length}/3</span>
            </div>
          </div>
          <button className="reflection__submit-btn" onClick={handleSubmit}>
            Complete Challenge
          </button>
        </div>
      )}
    </div>
  )
}
