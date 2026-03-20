import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Clock, Zap, Target, SkipForward, Lock } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { SKILL_DOMAINS } from '../data/skills'
import Paywall from '../components/Paywall'
import BottomNav from '../components/BottomNav'
import './ChallengeView.css'

const FREE_CHALLENGE_LIMIT = 1

export default function ChallengeView() {
  const { state, dispatch, isPro, freeChallengesUsed } = useApp()
  const navigate = useNavigate()
  const challenge = state.challenges.active
  const [showPaywall, setShowPaywall] = useState(false)

  const isLocked = !isPro && freeChallengesUsed >= FREE_CHALLENGE_LIMIT

  if (!challenge) {
    return (
      <div className="page page--padded-bottom challenge-view">
        <header className="page-header">
          <button className="icon-btn" onClick={() => navigate('/')}>
            <ChevronLeft size={24} />
          </button>
        </header>
        <div className="challenge-view__empty">
          <p>No active challenge. Check back tomorrow!</p>
          <button className="challenge-view__btn" onClick={() => navigate('/')}>
            Go Home
          </button>
        </div>
        <BottomNav />
      </div>
    )
  }

  const domain = SKILL_DOMAINS[challenge.skill_domain]
  const difficultyColor =
    challenge.difficulty <= 3
      ? 'var(--green)'
      : challenge.difficulty <= 6
      ? 'var(--yellow)'
      : challenge.difficulty <= 9
      ? 'var(--orange)'
      : 'var(--red)'

  function handleSkip() {
    if (isLocked) {
      setShowPaywall(true)
      return
    }
    dispatch({ type: 'SKIP_CHALLENGE' })
  }

  function handleStartReflection() {
    if (isLocked) {
      setShowPaywall(true)
      return
    }
    navigate('/reflection')
  }

  return (
    <div className="page page--padded-bottom challenge-view">
      <header className="page-header">
        <button className="icon-btn" onClick={() => navigate('/')}>
          <ChevronLeft size={24} />
        </button>
        <button className="challenge-view__skip" onClick={handleSkip}>
          <SkipForward size={16} />
          Skip
        </button>
      </header>

      {isLocked && (
        <div className="challenge-view__locked-banner" onClick={() => setShowPaywall(true)}>
          <Lock size={16} />
          <span>Free challenge used — Upgrade to Pro for unlimited access</span>
        </div>
      )}

      <div className="challenge-view__content animate-in">
        <div className="challenge-view__badge-row">
          <span
            className="challenge-view__difficulty"
            style={{ background: `${difficultyColor}15`, color: difficultyColor }}
          >
            <Target size={14} />
            Difficulty {challenge.difficulty}/10
          </span>
          <span className="challenge-view__xp">
            <Zap size={14} />
            +{challenge.xp_reward} XP
          </span>
          {!isPro && (
            <span className="challenge-view__plan-badge">
              {freeChallengesUsed}/{FREE_CHALLENGE_LIMIT} free
            </span>
          )}
        </div>

        <h1 className="challenge-view__title">{challenge.title}</h1>
        <p className="challenge-view__description">{challenge.description}</p>

        {domain && (
          <div className="challenge-view__domain">
            <span className="challenge-view__domain-icon">{domain.icon}</span>
            <span className="challenge-view__domain-label">{domain.label}</span>
          </div>
        )}

        <div className={`challenge-view__sections ${isLocked ? 'challenge-view__sections--blurred' : ''}`}>
          <div className="challenge-view__section">
            <h3 className="challenge-view__section-title">When to attempt</h3>
            <p className="challenge-view__section-text">{challenge.trigger}</p>
          </div>

          <div className="challenge-view__section">
            <h3 className="challenge-view__section-title">The action</h3>
            <p className="challenge-view__section-text">{challenge.action}</p>
          </div>

          <div className="challenge-view__section challenge-view__section--meta">
            <div className="challenge-view__meta-item">
              <Clock size={16} color="var(--text-muted)" />
              <span>~{challenge.duration_estimate} min</span>
            </div>
          </div>
        </div>

        <div className="challenge-view__cta-area">
          {isLocked ? (
            <button
              className="challenge-view__complete-btn challenge-view__complete-btn--locked"
              onClick={() => setShowPaywall(true)}
            >
              <Lock size={18} />
              Upgrade to Continue
            </button>
          ) : (
            <button
              className="challenge-view__complete-btn"
              onClick={handleStartReflection}
            >
              I Did It — Reflect
            </button>
          )}
          <p className="challenge-view__cta-hint">
            {isLocked
              ? 'Unlock unlimited challenges with the Pro plan.'
              : 'Complete the challenge, then reflect on how it went.'}
          </p>
        </div>
      </div>

      {showPaywall && <Paywall onDismiss={() => setShowPaywall(false)} />}
      <BottomNav />
    </div>
  )
}
