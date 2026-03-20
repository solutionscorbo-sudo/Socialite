export const ASSESSMENT_SCENARIOS = [
  {
    id: 1,
    scenario: "You arrive at a party where you don't know anyone. The host is busy. What do you do?",
    options: [
      { text: 'Find a quiet spot and observe the room before deciding anything', archetype: 'Observer' },
      { text: 'Walk up to the nearest group and introduce yourself', archetype: 'Initiator' },
      { text: 'Head to the drinks table and make a joke to whoever is nearby', archetype: 'Deflector' },
      { text: 'Pull out your phone and wait for someone to approach you', archetype: 'Avoider' },
    ],
    skill_signals: { initiating_conversation: true, eye_contact: true },
  },
  {
    id: 2,
    scenario: "A coworker asks what you really think about the new project direction. You disagree with the team's approach.",
    options: [
      { text: "Share your honest opinion directly and explain why", archetype: 'Initiator' },
      { text: "Say it's interesting but pivot to ask what they think first", archetype: 'Observer' },
      { text: 'Make a lighthearted comment that hints at your disagreement', archetype: 'Deflector' },
      { text: 'Say you\'re still thinking about it to avoid the conversation', archetype: 'Avoider' },
    ],
    skill_signals: { assertiveness: true, vulnerability: true },
  },
  {
    id: 3,
    scenario: "You're having coffee with a new acquaintance and the conversation hits a lull. Silence sets in.",
    options: [
      { text: 'Sit with the silence comfortably — let them fill it', archetype: 'Observer' },
      { text: 'Ask them a deeper question about something they mentioned earlier', archetype: 'Initiator' },
      { text: "Make a self-deprecating joke about being bad at small talk", archetype: 'Deflector' },
      { text: 'Check your phone and consider wrapping up early', archetype: 'Avoider' },
    ],
    skill_signals: { active_listening: true, initiating_conversation: true },
  },
  {
    id: 4,
    scenario: "Someone gives you a genuine compliment about your work in front of others.",
    options: [
      { text: "Thank them warmly and make eye contact", archetype: 'Performer' },
      { text: 'Deflect with humor — \"Must\'ve been a good day\"', archetype: 'Deflector' },
      { text: 'Quietly thank them and redirect attention elsewhere', archetype: 'Observer' },
      { text: 'Feel uncomfortable and change the subject quickly', archetype: 'Avoider' },
    ],
    skill_signals: { eye_contact: true, vulnerability: true },
  },
  {
    id: 5,
    scenario: "You need to ask your neighbor to turn down their music late at night.",
    options: [
      { text: "Knock on their door and make a calm, direct request", archetype: 'Initiator' },
      { text: "Write a friendly note and leave it on their door", archetype: 'Observer' },
      { text: "Bang on the wall and hope they get the hint", archetype: 'Deflector' },
      { text: "Put in earplugs and try to sleep through it", archetype: 'Avoider' },
    ],
    skill_signals: { assertiveness: true, nonverbal_communication: true },
  },
  {
    id: 6,
    scenario: "At a work meeting, you have an idea but someone else is dominating the discussion.",
    options: [
      { text: "Wait for a natural pause and share your idea clearly", archetype: 'Observer' },
      { text: "Jump in and redirect — \"I want to build on that with...\"", archetype: 'Performer' },
      { text: "Mention it casually after the meeting to a colleague", archetype: 'Deflector' },
      { text: "Keep it to yourself — it probably wasn't that good anyway", archetype: 'Avoider' },
    ],
    skill_signals: { assertiveness: true, initiating_conversation: true },
  },
  {
    id: 7,
    scenario: "A friend opens up about something they're struggling with.",
    options: [
      { text: "Listen fully, then ask how they're feeling about it now", archetype: 'Observer' },
      { text: "Share a similar experience of yours to show solidarity", archetype: 'Performer' },
      { text: "Try to lighten the mood with encouragement and optimism", archetype: 'Deflector' },
      { text: "Feel awkward and give generic advice to wrap it up", archetype: 'Avoider' },
    ],
    skill_signals: { active_listening: true, vulnerability: true },
  },
  {
    id: 8,
    scenario: "You're at a networking event. Someone important in your field is standing alone.",
    options: [
      { text: "Walk up and introduce yourself with a specific question about their work", archetype: 'Initiator' },
      { text: "Position yourself nearby and wait for a natural opening", archetype: 'Observer' },
      { text: "Make eye contact and smile, letting them come to you", archetype: 'Performer' },
      { text: "Convince yourself they're probably busy and leave them alone", archetype: 'Avoider' },
    ],
    skill_signals: { initiating_conversation: true, eye_contact: true },
  },
]
