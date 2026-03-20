import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { ASSESSMENT_SCENARIOS } from '../data/assessment'
import { CONTEXT_FLAGS } from '../data/skills'
import './Onboarding.css'

const HABIT_OPTIONS = [
  { id: 'morning', label: 'Morning routine', time: '7:00 – 9:00 AM' },
  { id: 'commute', label: 'Commute', time: '8:00 – 9:30 AM' },
  { id: 'lunch', label: 'Lunch break', time: '12:00 – 1:00 PM' },
  { id: 'afternoon', label: 'Afternoon break', time: '3:00 – 4:00 PM' },
  { id: 'evening', label: 'Evening wind-down', time: '7:00 – 9:00 PM' },
]

export default function Onboarding() {
  const { state, dispatch } = useApp()
  const [step, setStep] = useState(0)
  const [assessmentIndex, setAssessmentIndex] = useState(0)
  const [name, setName] = useState('')
  const [selectedContexts, setSelectedContexts] = useState([])
  const [outcomeGoal, setOutcomeGoal] = useState('')
  const [selectedHabits, setSelectedHabits] = useState([])

  const totalSteps = 5

  function nextStep() {
    setStep((s) => Math.min(s + 1, totalSteps - 1))
  }

  function handleAssessmentChoice(archetype) {
    dispatch({ type: 'RECORD_ASSESSMENT', payload: archetype })
    if (assessmentIndex < ASSESSMENT_SCENARIOS.length - 1) {
      setAssessmentIndex((i) => i + 1)
    } else {
      nextStep()
    }
  }

  function toggleContext(id) {
    setSelectedContexts((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    )
  }

  function toggleHabit(id) {
    setSelectedHabits((prev) =>
      prev.includes(id) ? prev.filter((h) => h !== id) : [...prev, id]
    )
  }

  function handleComplete() {
    dispatch({
      type: 'COMPLETE_ONBOARDING',
      payload: {
        name: name || 'User',
        contextFlags: selectedContexts,
        outcomeGoal,
        habitAnchors: selectedHabits,
      },
    })
  }

  return (
    <div className="onboarding">
      <div className="onboarding__progress">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div
            key={i}
            className={`onboarding__progress-dot ${
              i < step ? 'onboarding__progress-dot--done' : ''
            } ${i === step ? 'onboarding__progress-dot--active' : ''}`}
          />
        ))}
      </div>

      {step === 0 && (
        <div className="onboarding__screen animate-in">
          <div className="onboarding__hero">
            <div className="onboarding__logo">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <rect width="80" height="80" rx="20" fill="url(#logo-grad)" />
                <path
                  d="M25 55 C25 35, 40 20, 40 20 C40 20, 55 35, 55 55"
                  stroke="white"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="40" cy="30" r="6" fill="white" opacity="0.9" />
                <path d="M32 50 L48 50" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
                <defs>
                  <linearGradient id="logo-grad" x1="0" y1="0" x2="80" y2="80">
                    <stop offset="0%" stopColor="#6C5CE7" />
                    <stop offset="100%" stopColor="#00CEC9" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h1 className="onboarding__title">Socialite</h1>
            <p className="onboarding__hook">
              Most social skills aren't personality.<br />
              They're practice you haven't done yet.
            </p>
            <p className="onboarding__sub">
              Build real-world social confidence through daily micro-challenges
              backed by behavioral psychology.
            </p>
          </div>
          <button className="onboarding__cta" onClick={nextStep}>
            Begin Assessment
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="onboarding__screen animate-in" key={`assess-${assessmentIndex}`}>
          <div className="onboarding__assess-header">
            <span className="onboarding__assess-count">
              {assessmentIndex + 1} / {ASSESSMENT_SCENARIOS.length}
            </span>
            <h2 className="onboarding__assess-title">How would you respond?</h2>
          </div>
          <div className="onboarding__scenario">
            <p>{ASSESSMENT_SCENARIOS[assessmentIndex].scenario}</p>
          </div>
          <div className="onboarding__options">
            {ASSESSMENT_SCENARIOS[assessmentIndex].options.map((opt, i) => (
              <button
                key={i}
                className="onboarding__option"
                onClick={() => handleAssessmentChoice(opt.archetype)}
              >
                <span className="onboarding__option-letter">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="onboarding__option-text">{opt.text}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="onboarding__screen animate-in">
          <h2 className="onboarding__step-title">What's your name?</h2>
          <p className="onboarding__step-sub">We'll use this to personalize your experience.</p>
          <input
            className="onboarding__input"
            type="text"
            placeholder="Your first name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
          />
          <h2 className="onboarding__step-title" style={{ marginTop: 32 }}>
            Where do you want to grow?
          </h2>
          <p className="onboarding__step-sub">Select 1–3 areas of focus.</p>
          <div className="onboarding__context-grid">
            {CONTEXT_FLAGS.map((flag) => (
              <button
                key={flag.id}
                className={`onboarding__context-btn ${
                  selectedContexts.includes(flag.id) ? 'onboarding__context-btn--active' : ''
                }`}
                onClick={() => toggleContext(flag.id)}
              >
                <span className="onboarding__context-icon">{flag.icon}</span>
                <span>{flag.label}</span>
              </button>
            ))}
          </div>
          <input
            className="onboarding__input"
            type="text"
            placeholder="Your goal: e.g. &quot;Feel comfortable meeting new people&quot;"
            value={outcomeGoal}
            onChange={(e) => setOutcomeGoal(e.target.value)}
            style={{ marginTop: 20 }}
          />
          <button
            className="onboarding__cta"
            onClick={nextStep}
            disabled={selectedContexts.length === 0}
          >
            Continue
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="onboarding__screen animate-in">
          <h2 className="onboarding__step-title">When do you have 5 free minutes?</h2>
          <p className="onboarding__step-sub">
            We'll deliver challenges when you're most likely to act on them.
          </p>
          <div className="onboarding__habit-list">
            {HABIT_OPTIONS.map((habit) => (
              <button
                key={habit.id}
                className={`onboarding__habit-btn ${
                  selectedHabits.includes(habit.id) ? 'onboarding__habit-btn--active' : ''
                }`}
                onClick={() => toggleHabit(habit.id)}
              >
                <div className="onboarding__habit-info">
                  <span className="onboarding__habit-label">{habit.label}</span>
                  <span className="onboarding__habit-time">{habit.time}</span>
                </div>
                <div className={`onboarding__habit-check ${
                  selectedHabits.includes(habit.id) ? 'onboarding__habit-check--on' : ''
                }`}>
                  {selectedHabits.includes(habit.id) && '✓'}
                </div>
              </button>
            ))}
          </div>
          <button
            className="onboarding__cta"
            onClick={nextStep}
            disabled={selectedHabits.length === 0}
          >
            Continue
          </button>
        </div>
      )}

      {step === 4 && (
        <div className="onboarding__screen animate-in">
          <div className="onboarding__ready">
            <div className="onboarding__ready-icon">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="32" fill="var(--green-bg)" />
                <path
                  d="M20 32 L28 40 L44 24"
                  stroke="var(--green)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 className="onboarding__step-title">You're ready.</h2>
            <p className="onboarding__step-sub">
              Your first challenge is waiting. It's small, low-stakes, and designed
              to be completed today. Your journey starts with one action.
            </p>
            <div className="onboarding__ready-stats">
              <div className="onboarding__ready-stat">
                <span className="onboarding__ready-stat-value">
                  {selectedContexts.length}
                </span>
                <span className="onboarding__ready-stat-label">Focus areas</span>
              </div>
              <div className="onboarding__ready-stat">
                <span className="onboarding__ready-stat-value">6</span>
                <span className="onboarding__ready-stat-label">Skill domains</span>
              </div>
              <div className="onboarding__ready-stat">
                <span className="onboarding__ready-stat-value">50</span>
                <span className="onboarding__ready-stat-label">Challenges</span>
              </div>
            </div>
          </div>
          <button className="onboarding__cta onboarding__cta--glow" onClick={handleComplete}>
            Enter Socialite
          </button>
        </div>
      )}
    </div>
  )
}
