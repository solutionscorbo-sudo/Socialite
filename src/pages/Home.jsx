import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Flame, TrendingUp, ChevronRight, Zap, Crown, Lock } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { SKILL_DOMAINS, ARCHETYPES } from '../data/skills'
import { formatStreak } from '../utils/scoring'
import ProgressRing from '../components/ProgressRing'
import SkillBar from '../components/SkillBar'
import Paywall from '../components/Paywall'
import BottomNav from '../components/BottomNav'
import './Home.css'

const FREE_CHALLENGE_LIMIT = 1

export default function Home() {
  const { state, socialiteScore, levelInfo, motivationState, isPro, freeChallengesUsed } = useApp()
  const navigate = useNavigate()
  const [showPaywall, setShowPaywall] = useState(false)
  const { user, skillMatrix, challenges } = state
  const archetype = ARCHETYPES[user.archetype]
  const activeChallenge = challenges.active
  const isLocked = !isPro && freeChallengesUsed >= FREE_CHALLENGE_LIMIT

  const motivationColors = {
    Green: 'green',
    Yellow: 'yellow',
    Orange: 'orange',
    Red: 'red',
  }

  return (
    <div className="page page--padded-bottom home">
      <header className="home__header">
        <div className="home__greeting">
          <h1 className="home__name">Hey, {user.name}</h1>
          <span className={`badge badge--${motivationColors[motivationState]}`}>
            {motivationState === 'Green' && '🟢 Activated'}
            {motivationState === 'Yellow' && '🟡 Steady'}
            {motivationState === 'Orange' && '🟠 Rest Day'}
            {motivationState === 'Red' && '🔴 Reflect'}
          </span>
        </div>
        <div className={`home__plan-badge ${isPro ? 'home__plan-badge--pro' : ''}`}>
          {isPro ? <Crown size={14} /> : <Zap size={14} />}
          <span>{isPro ? 'Pro' : 'Free'}</span>
        </div>
      </header>

      <div className="home__score-section">
        <ProgressRing
          value={socialiteScore}
          max={1000}
          size={160}
          strokeWidth={10}
          label={socialiteScore}
          sublabel="Socialite Score"
        />
        <div className="home__score-meta">
          <div className="home__meta-item">
            <Flame size={18} color="var(--orange)" />
            <div>
              <span className="home__meta-value">{formatStreak(user.activeStreak)}</span>
              <span className="home__meta-label">Active Streak</span>
            </div>
          </div>
          <div className="home__meta-item">
            <TrendingUp size={18} color="var(--green)" />
            <div>
              <span className="home__meta-value">{user.totalXp} XP</span>
              <span className="home__meta-label">
                {levelInfo.xpToNext - levelInfo.currentXp} to next level
              </span>
            </div>
          </div>
        </div>
      </div>

      {archetype && (
        <div className="home__archetype">
          <span className="home__archetype-label">Your Archetype</span>
          <span className="home__archetype-name">{archetype.label}</span>
        </div>
      )}

      {activeChallenge && (
        <button
          className={`home__challenge-card ${isLocked ? 'home__challenge-card--locked' : ''}`}
          onClick={() => isLocked ? setShowPaywall(true) : navigate('/challenge')}
        >
          <div className="home__challenge-top">
            <span className="home__challenge-tag">
              {isLocked ? 'Upgrade to Unlock' : "Today's Challenge"}
            </span>
            {isLocked ? <Lock size={16} color="var(--primary)" /> : <ChevronRight size={18} color="var(--text-muted)" />}
          </div>
          <h3 className="home__challenge-title">{activeChallenge.title}</h3>
          <p className="home__challenge-desc">{activeChallenge.description}</p>
          <div className="home__challenge-meta">
            <span className="badge badge--primary">
              Difficulty {activeChallenge.difficulty}
            </span>
            <span className="home__challenge-xp">+{activeChallenge.xp_reward} XP</span>
            {!isPro && (
              <span className="home__challenge-limit">
                {freeChallengesUsed}/{FREE_CHALLENGE_LIMIT} free
              </span>
            )}
          </div>
        </button>
      )}

      {isLocked && (
        <button className="home__upgrade-banner" onClick={() => setShowPaywall(true)}>
          <Crown size={18} />
          <div>
            <h3>Unlock Unlimited Challenges</h3>
            <p>Go Pro for $9/month — all 50 challenges, full coach access, and more.</p>
          </div>
          <ChevronRight size={18} />
        </button>
      )}

      {!activeChallenge && challenges.completedToday.length > 0 && !isLocked && (
        <div className="home__completed-banner">
          <span className="home__completed-icon">✓</span>
          <div>
            <h3>Challenge Complete!</h3>
            <p>Great work today. Come back tomorrow for your next challenge.</p>
          </div>
        </div>
      )}

      <div className="home__skills-section">
        <div className="home__section-header">
          <h2 className="home__section-title">Skill Matrix</h2>
          <button className="home__see-all" onClick={() => navigate('/profile')}>
            See all <ChevronRight size={14} />
          </button>
        </div>
        <div className="home__skills-list">
          {Object.entries(skillMatrix)
            .sort((a, b) => b[1].score - a[1].score)
            .slice(0, 4)
            .map(([id, skill]) => (
              <SkillBar key={id} skillId={id} score={skill.score} compact />
            ))}
        </div>
      </div>

      {challenges.history.length > 0 && (
        <div className="home__recent-section">
          <h2 className="home__section-title">Recent Activity</h2>
          <div className="home__recent-list">
            {challenges.history
              .slice(-3)
              .reverse()
              .map((entry, i) => {
                const domain = SKILL_DOMAINS[
                  state.challenges.completedAll.includes(entry.challengeId)
                    ? 'active_listening'
                    : 'eye_contact'
                ]
                return (
                  <div key={i} className="home__recent-item">
                    <div className="home__recent-dot" />
                    <div className="home__recent-info">
                      <span className="home__recent-xp">+{entry.xpEarned} XP</span>
                      <span className="home__recent-delta">
                        +{entry.skillDelta} skill points
                      </span>
                    </div>
                    <span className="home__recent-time">
                      {formatTimeAgo(entry.completedAt)}
                    </span>
                  </div>
                )
              })}
          </div>
        </div>
      )}

      {showPaywall && <Paywall onDismiss={() => setShowPaywall(false)} />}
      <BottomNav />
    </div>
  )
}

function formatTimeAgo(ts) {
  const diff = Date.now() - ts
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}
