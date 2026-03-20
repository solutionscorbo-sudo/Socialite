export const SKILL_DOMAINS = {
  eye_contact: {
    id: 'eye_contact',
    label: 'Eye Contact',
    icon: '👁️',
    description: 'Maintaining comfortable, confident eye contact during interactions',
  },
  initiating_conversation: {
    id: 'initiating_conversation',
    label: 'Initiating Conversation',
    icon: '💬',
    description: 'Starting conversations with new or familiar people',
  },
  active_listening: {
    id: 'active_listening',
    label: 'Active Listening',
    icon: '👂',
    description: 'Fully engaging with what others say and showing it',
  },
  assertiveness: {
    id: 'assertiveness',
    label: 'Assertiveness',
    icon: '🛡️',
    description: 'Expressing needs, opinions, and boundaries clearly',
  },
  vulnerability: {
    id: 'vulnerability',
    label: 'Vulnerability',
    icon: '💎',
    description: 'Sharing authentic thoughts and feelings with others',
  },
  nonverbal_communication: {
    id: 'nonverbal_communication',
    label: 'Nonverbal Communication',
    icon: '🤝',
    description: 'Using body language, posture, and gestures effectively',
  },
}

export const MVP_SKILL_IDS = Object.keys(SKILL_DOMAINS)

export const ARCHETYPES = {
  Observer: {
    id: 'Observer',
    label: 'The Observer',
    description: 'You watch, analyze, and understand — but hold back from jumping in.',
    strengths: ['active_listening', 'nonverbal_communication'],
    growth_areas: ['initiating_conversation', 'vulnerability'],
  },
  Initiator: {
    id: 'Initiator',
    label: 'The Initiator',
    description: 'You start conversations easily but may struggle going deeper.',
    strengths: ['initiating_conversation', 'eye_contact'],
    growth_areas: ['active_listening', 'vulnerability'],
  },
  Deflector: {
    id: 'Deflector',
    label: 'The Deflector',
    description: 'You keep things light and redirect away from depth.',
    strengths: ['initiating_conversation', 'nonverbal_communication'],
    growth_areas: ['vulnerability', 'assertiveness'],
  },
  Performer: {
    id: 'Performer',
    label: 'The Performer',
    description: 'You shine in groups but find one-on-one intimacy harder.',
    strengths: ['eye_contact', 'initiating_conversation'],
    growth_areas: ['vulnerability', 'active_listening'],
  },
  Avoider: {
    id: 'Avoider',
    label: 'The Avoider',
    description: 'You feel safest alone — social situations drain or scare you.',
    strengths: ['active_listening'],
    growth_areas: ['initiating_conversation', 'eye_contact', 'assertiveness'],
  },
}

export const CONTEXT_FLAGS = [
  { id: 'work', label: 'Work & Career', icon: '💼' },
  { id: 'dating', label: 'Dating & Romance', icon: '❤️' },
  { id: 'friendship', label: 'Friendships', icon: '🤗' },
  { id: 'networking', label: 'Networking', icon: '🌐' },
  { id: 'family', label: 'Family', icon: '🏠' },
]

export const DECAY_RATE = 0.02
export const DECAY_THRESHOLD_DAYS = 7
