import { DECAY_RATE, DECAY_THRESHOLD_DAYS } from '../data/skills'

export function calculateSocialiteScore(skillMatrix) {
  const skills = Object.values(skillMatrix)
  if (skills.length === 0) return 0
  const avg = skills.reduce((sum, s) => sum + s.score, 0) / skills.length
  return Math.round((avg / 100) * 1000)
}

export function applySkillDecay(skillNode) {
  if (!skillNode.lastPracticed) return skillNode
  const daysSince = Math.floor(
    (Date.now() - skillNode.lastPracticed) / (1000 * 60 * 60 * 24)
  )
  if (daysSince < DECAY_THRESHOLD_DAYS) return skillNode
  const decayDays = daysSince - DECAY_THRESHOLD_DAYS
  const decayAmount = decayDays * DECAY_RATE * 100
  return {
    ...skillNode,
    score: Math.max(0, skillNode.score - decayAmount),
  }
}

export function getSkillLevel(score) {
  if (score >= 80) return 'Advanced'
  if (score >= 50) return 'Intermediate'
  if (score >= 20) return 'Beginner'
  return 'Novice'
}

export function calculateXpForLevel(level) {
  return Math.floor(100 * Math.pow(1.3, level - 1))
}

export function getLevelFromXp(totalXp) {
  let level = 1
  let xpNeeded = 100
  let remaining = totalXp
  while (remaining >= xpNeeded) {
    remaining -= xpNeeded
    level++
    xpNeeded = calculateXpForLevel(level)
  }
  return { level, currentXp: remaining, xpToNext: xpNeeded }
}

export function determineArchetype(responses) {
  const counts = {}
  responses.forEach((r) => {
    counts[r] = (counts[r] || 0) + 1
  })
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Observer'
}

export function getInitialSkillScores(archetype) {
  const base = {
    eye_contact: 25,
    initiating_conversation: 25,
    active_listening: 25,
    assertiveness: 25,
    vulnerability: 25,
    nonverbal_communication: 25,
  }

  const boosts = {
    Observer: { active_listening: 20, nonverbal_communication: 10 },
    Initiator: { initiating_conversation: 20, eye_contact: 15 },
    Deflector: { initiating_conversation: 15, nonverbal_communication: 15 },
    Performer: { eye_contact: 20, initiating_conversation: 15 },
    Avoider: { active_listening: 15 },
  }

  const archetypeBoosts = boosts[archetype] || {}
  const result = {}
  for (const [key, val] of Object.entries(base)) {
    result[key] = {
      score: val + (archetypeBoosts[key] || 0),
      lastPracticed: null,
      history: [],
    }
  }
  return result
}

export function pickChallenge(challenges, skillMatrix, completedIds, skippedIds) {
  const available = challenges.filter(
    (c) => !completedIds.includes(c.id)
  )
  if (available.length === 0) return challenges[0]

  const scored = available.map((c) => {
    const skill = skillMatrix[c.skill_domain]
    const skillScore = skill?.score || 25
    const idealDifficulty = Math.max(1, Math.min(10, Math.round(skillScore / 10)))
    const difficultyGap = Math.abs(c.difficulty - idealDifficulty)
    const skipPenalty = skippedIds.includes(c.id) ? 3 : 0
    return { challenge: c, score: difficultyGap + skipPenalty }
  })

  scored.sort((a, b) => a.score - b.score)
  const top = scored.slice(0, 5)
  return top[Math.floor(Math.random() * top.length)].challenge
}

export function getMotivationState(completionRate7d, streak) {
  if (completionRate7d >= 0.7 && streak >= 3) return 'Green'
  if (completionRate7d >= 0.4) return 'Yellow'
  if (completionRate7d >= 0.15) return 'Orange'
  return 'Red'
}

export function formatStreak(days) {
  if (days === 0) return 'No streak yet'
  if (days === 1) return '1 day'
  return `${days} days`
}
