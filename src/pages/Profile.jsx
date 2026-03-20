import { useNavigate } from 'react-router-dom'
import { ChevronLeft, RotateCcw, Flame, Trophy, Target, Crown } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { SKILL_DOMAINS, ARCHETYPES } from '../data/skills'
import { getSkillLevel, formatStreak } from '../utils/scoring'
import ProgressRing from '../components/ProgressRing'
import SkillBar from '../components/SkillBar'
import BottomNav from '../components/BottomNav'
import './Profile.css'

export default function Profile() {
  const { state, dispatch, socialiteScore, levelInfo, isPro, STRIPE_PRO_LINK } = useApp()
  const navigate = useNavigate()
  const { user, skillMatrix, challenges, reflections } = state
  const archetype = ARCHETYPES[user.archetype]

  const totalCompleted = challenges.completedAll.length
  const totalSkipped = challenges.skippedAll.length
  const avgSelfRating =
    reflections.length > 0
      ? (reflections.reduce((s, r) => s + (r.selfRating || 0), 0) / reflections.length).toFixed(1)
      : '—'

  const sortedSkills = Object.entries(skillMatrix).sort((a, b) => b[1].score - a[1].score)
  const topSkill = sortedSkills[0]
  const weakestSkill = sortedSkills[sortedSkills.length - 1]

  return (
    <div className="page page--padded-bottom profile">
      <header className="page-header">
        <button className="icon-btn" onClick={() => navigate('/')}>
          <ChevronLeft size={24} />
        </button>
        <h2 className="profile__header-title">Profile</h2>
        <div style={{ width: 44 }} />
      </header>

      <div className="profile__hero">
        <div className="profile__avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <h2 className="profile__name">{user.name}</h2>
        {archetype && (
          <span className="profile__archetype">{archetype.label}</span>
        )}
      </div>

      <div className="profile__score-row">
        <ProgressRing
          value={socialiteScore}
          max={1000}
          size={120}
          strokeWidth={8}
          label={socialiteScore}
          sublabel="Score"
        />
        <div className="profile__quick-stats">
          <div className="profile__stat">
            <Flame size={18} color="var(--orange)" />
            <div>
              <span className="profile__stat-value">{formatStreak(user.activeStreak)}</span>
              <span className="profile__stat-label">Streak</span>
            </div>
          </div>
          <div className="profile__stat">
            <Trophy size={18} color="var(--yellow)" />
            <div>
              <span className="profile__stat-value">{totalCompleted}</span>
              <span className="profile__stat-label">Completed</span>
            </div>
          </div>
          <div className="profile__stat">
            <Target size={18} color="var(--primary)" />
            <div>
              <span className="profile__stat-value">Lv.{levelInfo.level}</span>
              <span className="profile__stat-label">{user.totalXp} XP</span>
            </div>
          </div>
        </div>
      </div>

      <div className="profile__xp-bar">
        <div className="profile__xp-header">
          <span>Level {levelInfo.level}</span>
          <span>{levelInfo.currentXp}/{levelInfo.xpToNext} XP</span>
        </div>
        <div className="profile__xp-track">
          <div
            className="profile__xp-fill"
            style={{ width: `${(levelInfo.currentXp / levelInfo.xpToNext) * 100}%` }}
          />
        </div>
      </div>

      <div className="profile__section">
        <h3 className="profile__section-title">Skill Matrix</h3>
        <div className="profile__radar">
          <SkillRadar skills={skillMatrix} />
        </div>
        <div className="profile__skills-detail">
          {sortedSkills.map(([id, skill]) => (
            <div key={id} className="profile__skill-row">
              <SkillBar skillId={id} score={skill.score} />
              <span className="profile__skill-level">{getSkillLevel(skill.score)}</span>
            </div>
          ))}
        </div>
      </div>

      {(topSkill || weakestSkill) && (
        <div className="profile__insights">
          <h3 className="profile__section-title">Insights</h3>
          <div className="profile__insight-cards">
            {topSkill && (
              <div className="profile__insight-card profile__insight-card--green">
                <span className="profile__insight-label">Strongest</span>
                <span className="profile__insight-icon">
                  {SKILL_DOMAINS[topSkill[0]]?.icon}
                </span>
                <span className="profile__insight-name">
                  {SKILL_DOMAINS[topSkill[0]]?.label}
                </span>
                <span className="profile__insight-score">{Math.round(topSkill[1].score)}</span>
              </div>
            )}
            {weakestSkill && (
              <div className="profile__insight-card profile__insight-card--orange">
                <span className="profile__insight-label">Growth Area</span>
                <span className="profile__insight-icon">
                  {SKILL_DOMAINS[weakestSkill[0]]?.icon}
                </span>
                <span className="profile__insight-name">
                  {SKILL_DOMAINS[weakestSkill[0]]?.label}
                </span>
                <span className="profile__insight-score">
                  {Math.round(weakestSkill[1].score)}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="profile__section">
        <h3 className="profile__section-title">Stats</h3>
        <div className="profile__stats-grid">
          <div className="profile__stats-item">
            <span className="profile__stats-value">{totalCompleted}</span>
            <span className="profile__stats-label">Challenges Done</span>
          </div>
          <div className="profile__stats-item">
            <span className="profile__stats-value">{totalSkipped}</span>
            <span className="profile__stats-label">Skipped</span>
          </div>
          <div className="profile__stats-item">
            <span className="profile__stats-value">{avgSelfRating}</span>
            <span className="profile__stats-label">Avg Rating</span>
          </div>
          <div className="profile__stats-item">
            <span className="profile__stats-value">{reflections.length}</span>
            <span className="profile__stats-label">Reflections</span>
          </div>
        </div>
      </div>

      <div className="profile__section">
        <h3 className="profile__section-title">Your Plan</h3>
        {isPro ? (
          <div className="profile__plan-card profile__plan-card--pro">
            <Crown size={20} />
            <div>
              <h4>Pro Plan</h4>
              <p>Unlimited challenges &middot; $9/month</p>
            </div>
          </div>
        ) : (
          <div className="profile__plan-card">
            <div className="profile__plan-info">
              <h4>Free Plan</h4>
              <p>1 challenge included &middot; Limited features</p>
            </div>
            <button
              className="profile__upgrade-btn"
              onClick={() => {
                dispatch({ type: 'UPGRADE_TO_PRO' })
                window.open(STRIPE_PRO_LINK, '_blank')
              }}
            >
              <Crown size={14} />
              Upgrade
            </button>
          </div>
        )}
      </div>

      <button
        className="profile__reset-btn"
        onClick={() => {
          if (confirm('Reset all progress? This cannot be undone.')) {
            localStorage.clear()
            dispatch({ type: 'RESET' })
            navigate('/')
          }
        }}
      >
        <RotateCcw size={14} />
        Reset Progress
      </button>

      <BottomNav />
    </div>
  )
}

function SkillRadar({ skills }) {
  const entries = Object.entries(skills)
  if (entries.length === 0) return null

  const size = 200
  const cx = size / 2
  const cy = size / 2
  const maxR = 80
  const levels = [25, 50, 75, 100]

  const points = entries.map(([, skill], i) => {
    const angle = (Math.PI * 2 * i) / entries.length - Math.PI / 2
    const r = (skill.score / 100) * maxR
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      labelX: cx + (maxR + 18) * Math.cos(angle),
      labelY: cy + (maxR + 18) * Math.sin(angle),
    }
  })

  const polygon = points.map((p) => `${p.x},${p.y}`).join(' ')

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="skill-radar-svg">
      {levels.map((level) => {
        const r = (level / 100) * maxR
        const gridPoints = entries.map((_, i) => {
          const angle = (Math.PI * 2 * i) / entries.length - Math.PI / 2
          return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`
        })
        return (
          <polygon
            key={level}
            points={gridPoints.join(' ')}
            fill="none"
            stroke="var(--border-light)"
            strokeWidth="1"
          />
        )
      })}
      {entries.map((_, i) => {
        const angle = (Math.PI * 2 * i) / entries.length - Math.PI / 2
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={cx + maxR * Math.cos(angle)}
            y2={cy + maxR * Math.sin(angle)}
            stroke="var(--border-light)"
            strokeWidth="1"
          />
        )
      })}
      <polygon
        points={polygon}
        fill="rgba(108, 92, 231, 0.15)"
        stroke="var(--primary)"
        strokeWidth="2"
      />
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4" fill="var(--primary)" />
      ))}
    </svg>
  )
}
