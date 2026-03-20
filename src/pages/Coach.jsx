import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Send } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { SKILL_DOMAINS, ARCHETYPES } from '../data/skills'
import { getSkillLevel } from '../utils/scoring'
import BottomNav from '../components/BottomNav'
import './Coach.css'

function generateCoachResponse(message, state, socialiteScore) {
  const user = state.user
  const archetype = ARCHETYPES[user.archetype]
  const skills = state.skillMatrix
  const completedCount = state.challenges.completedAll.length
  const skippedCount = state.challenges.skippedAll.length
  const sortedSkills = Object.entries(skills).sort((a, b) => b[1].score - a[1].score)
  const topSkill = sortedSkills[0]
  const weakSkill = sortedSkills[sortedSkills.length - 1]
  const msg = message.toLowerCase()

  if (completedCount === 0) {
    return "Welcome! You haven't completed your first challenge yet. That's completely okay — the hardest part is always the first one. Go to your active challenge, attempt it today, and come back to tell me how it went. No judgment here."
  }

  if (msg.includes('scared') || msg.includes('afraid') || msg.includes('anxious') || msg.includes('nervous')) {
    return `That feeling is valid, ${user.name}. Anxiety before a social challenge isn't a sign to stop — it's a signal that you're at the edge of your comfort zone. That's exactly where growth happens. Your ${archetype?.label || 'archetype'} pattern means you tend to pull back here. What if we found a smaller version of what's scaring you?`
  }

  if (msg.includes('skip') || msg.includes('avoid') || msg.includes("can't do")) {
    const skipRate = skippedCount > 0 ? Math.round((skippedCount / (skippedCount + completedCount)) * 100) : 0
    return `I see you're feeling resistance. That's not weakness — it's information. You've skipped ${skippedCount} challenges (${skipRate}% skip rate). The pattern I notice: you tend to avoid challenges in ${SKILL_DOMAINS[weakSkill?.[0]]?.label || 'your weakest area'}. What specifically gets in the way? Is it timing, or something deeper?`
  }

  if (msg.includes('progress') || msg.includes('how am i doing') || msg.includes('stats')) {
    return `Here's where you stand, ${user.name}: Socialite Score ${socialiteScore}/1000. You've completed ${completedCount} challenges. Your strongest domain is ${SKILL_DOMAINS[topSkill?.[0]]?.label} (${Math.round(topSkill?.[1]?.score || 0)}), and your biggest growth opportunity is ${SKILL_DOMAINS[weakSkill?.[0]]?.label} (${Math.round(weakSkill?.[1]?.score || 0)}). ${user.activeStreak > 0 ? `You're on a ${user.activeStreak}-day streak — keep it going.` : "Let's build that streak back up."}`
  }

  if (msg.includes('tip') || msg.includes('advice') || msg.includes('help')) {
    const tips = [
      `As ${archetype?.label || 'your archetype'}, your superpower is ${SKILL_DOMAINS[topSkill?.[0]]?.label}. Use it as an entry ramp into harder challenges.`,
      `Try linking your next challenge to your ${state.user.habitAnchors[0] || 'morning'} routine. Habit stacking dramatically increases follow-through.`,
      `Your weakest area — ${SKILL_DOMAINS[weakSkill?.[0]]?.label} — doesn't need a breakthrough. It needs one small rep. What's the smallest version of that skill you could practice today?`,
      `Remember: social skills aren't personality traits. They're behaviors. And behaviors respond to practice. You've already proven that with ${completedCount} completed challenges.`,
    ]
    return tips[Math.floor(Math.random() * tips.length)]
  }

  if (msg.includes('streak') || msg.includes('motivation') || msg.includes('unmotivated')) {
    if (user.activeStreak === 0) {
      return "Starting fresh isn't failure — it's a choice. The users who grow most aren't the ones who never break a streak. They're the ones who restart. One challenge today puts you back on the path. Which skill do you want to work on?"
    }
    return `You're on a ${user.activeStreak}-day streak. That's not nothing — that's ${user.activeStreak} days of showing up when it would've been easier not to. Momentum compounds. What's making you question it?`
  }

  const genericResponses = [
    `Thanks for sharing that, ${user.name}. Based on your ${archetype?.label || ''} profile and where you are right now (${getSkillLevel(weakSkill?.[1]?.score || 25)} level in ${SKILL_DOMAINS[weakSkill?.[0]]?.label}), I'd suggest focusing on low-stakes reps this week. What specific situation feels most challenging right now?`,
    `I hear you. Here's what your data tells me: you're strongest in ${SKILL_DOMAINS[topSkill?.[0]]?.label} and still building ${SKILL_DOMAINS[weakSkill?.[0]]?.label}. Every person's path through Socialite is different. What matters is that you keep showing up. What's on your mind?`,
    `That's a useful observation about yourself. ${archetype?.description || ''} The fact that you're reflecting on it means you're already ahead. Want to explore that further, or should I suggest a challenge that addresses what you're feeling?`,
  ]

  return genericResponses[Math.floor(Math.random() * genericResponses.length)]
}

export default function Coach() {
  const { state, dispatch, socialiteScore } = useApp()
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState(() => {
    if (state.coachMessages.length > 0) return state.coachMessages
    return [
      {
        role: 'coach',
        content: `Hey ${state.user.name}. I'm your Socialite Coach — always here, never judgmental. I know your skill profile, your patterns, and your history. Ask me anything about your progress, or just tell me what's on your mind.`,
        timestamp: Date.now(),
      },
    ]
  })
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  function handleSend() {
    if (!input.trim()) return
    const userMsg = { role: 'user', content: input.trim(), timestamp: Date.now() }
    const newMessages = [...messages, userMsg]
    setMessages(newMessages)
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const response = generateCoachResponse(input.trim(), state, socialiteScore)
      const coachMsg = { role: 'coach', content: response, timestamp: Date.now() }
      const updated = [...newMessages, coachMsg]
      setMessages(updated)
      setIsTyping(false)

      dispatch({ type: 'ADD_COACH_MESSAGE', payload: userMsg })
      dispatch({ type: 'ADD_COACH_MESSAGE', payload: coachMsg })
    }, 800 + Math.random() * 1200)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const quickPrompts = [
    'How am I doing?',
    'Give me a tip',
    "I'm feeling anxious",
    'Why do I keep skipping?',
  ]

  return (
    <div className="page coach">
      <header className="page-header">
        <button className="icon-btn" onClick={() => navigate('/')}>
          <ChevronLeft size={24} />
        </button>
        <div className="coach__header-info">
          <h2 className="coach__header-title">Socialite Coach</h2>
          <span className="coach__header-status">Always available</span>
        </div>
        <div className="coach__header-avatar">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="18" fill="url(#coach-grad)" />
            <path d="M12 24 C12 18, 18 12, 18 12 C18 12, 24 18, 24 24" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <circle cx="18" cy="15" r="3" fill="white" opacity="0.9" />
            <defs>
              <linearGradient id="coach-grad" x1="0" y1="0" x2="36" y2="36">
                <stop offset="0%" stopColor="#6C5CE7" />
                <stop offset="100%" stopColor="#00CEC9" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </header>

      <div className="coach__messages">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`coach__message coach__message--${msg.role}`}
          >
            {msg.role === 'coach' && (
              <div className="coach__message-avatar">S</div>
            )}
            <div className="coach__message-bubble">
              <p>{msg.content}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="coach__message coach__message--coach">
            <div className="coach__message-avatar">S</div>
            <div className="coach__message-bubble coach__typing">
              <span /><span /><span />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {messages.length <= 1 && (
        <div className="coach__quick-prompts">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              className="coach__quick-btn"
              onClick={() => {
                setInput(prompt)
                setTimeout(() => {
                  const userMsg = { role: 'user', content: prompt, timestamp: Date.now() }
                  const newMsgs = [...messages, userMsg]
                  setMessages(newMsgs)
                  setIsTyping(true)
                  setTimeout(() => {
                    const response = generateCoachResponse(prompt, state, socialiteScore)
                    const coachMsg = { role: 'coach', content: response, timestamp: Date.now() }
                    setMessages([...newMsgs, coachMsg])
                    setIsTyping(false)
                    dispatch({ type: 'ADD_COACH_MESSAGE', payload: userMsg })
                    dispatch({ type: 'ADD_COACH_MESSAGE', payload: coachMsg })
                  }, 800 + Math.random() * 1200)
                  setInput('')
                }, 100)
              }}
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      <div className="coach__input-area">
        <div className="coach__input-wrapper">
          <textarea
            className="coach__input"
            placeholder="Message your coach..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
          />
          <button
            className={`coach__send-btn ${input.trim() ? 'coach__send-btn--active' : ''}`}
            onClick={handleSend}
            disabled={!input.trim()}
          >
            <Send size={18} />
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
