import { SKILL_DOMAINS } from '../data/skills'
import './SkillBar.css'

export default function SkillBar({ skillId, score, compact = false }) {
  const domain = SKILL_DOMAINS[skillId]
  if (!domain) return null

  return (
    <div className={`skill-bar ${compact ? 'skill-bar--compact' : ''}`}>
      <div className="skill-bar__header">
        <span className="skill-bar__icon">{domain.icon}</span>
        <span className="skill-bar__label">{domain.label}</span>
        <span className="skill-bar__score">{Math.round(score)}</span>
      </div>
      <div className="skill-bar__track">
        <div
          className="skill-bar__fill"
          style={{ width: `${Math.min(100, score)}%` }}
        />
      </div>
    </div>
  )
}
