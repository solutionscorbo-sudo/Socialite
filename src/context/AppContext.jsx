import { createContext, useContext, useReducer, useEffect } from 'react'
import { CHALLENGES } from '../data/challenges'
import {
  calculateSocialiteScore,
  getLevelFromXp,
  getInitialSkillScores,
  determineArchetype,
  pickChallenge,
  getMotivationState,
  applySkillDecay,
} from '../utils/scoring'

const AppContext = createContext(null)
const STORAGE_KEY = 'socialite_state'
const TERMS_VERSION = '1.0'

const STRIPE_PRO_LINK = 'https://buy.stripe.com/8x24gzbZadC82BN6c44AU01'

const initialState = {
  auth: null,
  termsAccepted: null,
  planSelected: false,
  subscription: {
    plan: 'free',
    activatedAt: null,
  },
  onboardingComplete: false,
  onboardingStep: 0,
  user: {
    name: '',
    archetype: null,
    contextFlags: [],
    outcomeGoal: '',
    habitAnchors: [],
    totalXp: 0,
    activeStreak: 0,
    attemptStreak: 0,
    lastActivity: null,
  },
  skillMatrix: {},
  challenges: {
    active: null,
    completedToday: [],
    completedAll: [],
    skippedAll: [],
    history: [],
  },
  reflections: [],
  coachMessages: [],
  assessmentResponses: [],
}

function reducer(state, action) {
  switch (action.type) {
    case 'SIGN_IN':
      return {
        ...state,
        auth: {
          method: action.payload.method,
          email: action.payload.email,
          timestamp: Date.now(),
        },
      }

    case 'SELECT_PLAN':
      return {
        ...state,
        planSelected: true,
        subscription: {
          plan: action.payload.plan,
          activatedAt: Date.now(),
        },
      }

    case 'UPGRADE_TO_PRO':
      return {
        ...state,
        subscription: {
          plan: 'pro',
          activatedAt: Date.now(),
        },
      }

    case 'ACCEPT_TERMS':
      return {
        ...state,
        termsAccepted: { timestamp: Date.now(), version: TERMS_VERSION },
      }

    case 'SET_ONBOARDING_STEP':
      return { ...state, onboardingStep: action.payload }

    case 'RECORD_ASSESSMENT':
      return {
        ...state,
        assessmentResponses: [...state.assessmentResponses, action.payload],
      }

    case 'COMPLETE_ONBOARDING': {
      const { name, contextFlags, outcomeGoal, habitAnchors } = action.payload
      const archetype = determineArchetype(state.assessmentResponses)
      const skillMatrix = getInitialSkillScores(archetype)
      const firstChallenge = pickChallenge(CHALLENGES, skillMatrix, [], [])
      return {
        ...state,
        onboardingComplete: true,
        user: {
          ...state.user,
          name,
          archetype,
          contextFlags,
          outcomeGoal,
          habitAnchors,
          lastActivity: Date.now(),
        },
        skillMatrix,
        challenges: {
          ...state.challenges,
          active: firstChallenge,
        },
      }
    }

    case 'ACCEPT_CHALLENGE':
      return {
        ...state,
        challenges: {
          ...state.challenges,
          active: action.payload,
        },
      }

    case 'COMPLETE_CHALLENGE': {
      const { challengeId, reflection } = action.payload
      const challenge = CHALLENGES.find((c) => c.id === challengeId)
      if (!challenge) return state

      const skillDomain = challenge.skill_domain
      const currentSkill = state.skillMatrix[skillDomain]
      const skillDelta = Math.max(1, Math.round((11 - challenge.difficulty) * 0.8 + reflection.selfRating * 1.5))
      const newScore = Math.min(100, (currentSkill?.score || 25) + skillDelta)

      const newSkillMatrix = {
        ...state.skillMatrix,
        [skillDomain]: {
          ...currentSkill,
          score: newScore,
          lastPracticed: Date.now(),
          history: [
            ...(currentSkill?.history || []),
            { challengeId, delta: skillDelta, date: Date.now() },
          ],
        },
      }

      const isNewDay = !isSameDay(state.user.lastActivity, Date.now())
      const newStreak = isNewDay
        ? state.user.activeStreak + 1
        : state.user.activeStreak || 1

      const newXp = state.user.totalXp + challenge.xp_reward
      const completedAll = [...state.challenges.completedAll, challengeId]
      const nextChallenge = pickChallenge(
        CHALLENGES,
        newSkillMatrix,
        completedAll,
        state.challenges.skippedAll
      )

      return {
        ...state,
        user: {
          ...state.user,
          totalXp: newXp,
          activeStreak: newStreak,
          attemptStreak: Math.max(newStreak, state.user.attemptStreak),
          lastActivity: Date.now(),
        },
        skillMatrix: newSkillMatrix,
        challenges: {
          ...state.challenges,
          active: null,
          completedToday: [...state.challenges.completedToday, challengeId],
          completedAll,
          history: [
            ...state.challenges.history,
            {
              challengeId,
              completedAt: Date.now(),
              reflection,
              skillDelta,
              xpEarned: challenge.xp_reward,
            },
          ],
        },
        reflections: [
          ...state.reflections,
          { ...reflection, challengeId, createdAt: Date.now() },
        ],
      }
    }

    case 'SKIP_CHALLENGE': {
      const skippedId = state.challenges.active?.id
      if (!skippedId) return state
      const skippedAll = [...state.challenges.skippedAll, skippedId]
      const nextChallenge = pickChallenge(
        CHALLENGES,
        state.skillMatrix,
        state.challenges.completedAll,
        skippedAll
      )
      return {
        ...state,
        challenges: {
          ...state.challenges,
          active: nextChallenge,
          skippedAll,
        },
        user: {
          ...state.user,
          lastActivity: Date.now(),
          attemptStreak: isSameDay(state.user.lastActivity, Date.now())
            ? state.user.attemptStreak
            : state.user.attemptStreak + 1,
        },
      }
    }

    case 'LOAD_NEXT_CHALLENGE': {
      const next = pickChallenge(
        CHALLENGES,
        state.skillMatrix,
        state.challenges.completedAll,
        state.challenges.skippedAll
      )
      return {
        ...state,
        challenges: { ...state.challenges, active: next },
      }
    }

    case 'ADD_COACH_MESSAGE':
      return {
        ...state,
        coachMessages: [...state.coachMessages, action.payload],
      }

    case 'APPLY_DECAY': {
      const decayedMatrix = {}
      for (const [key, node] of Object.entries(state.skillMatrix)) {
        decayedMatrix[key] = applySkillDecay(node)
      }
      return { ...state, skillMatrix: decayedMatrix }
    }

    case 'RESET':
      return initialState

    case 'HYDRATE':
      return { ...initialState, ...action.payload }

    default:
      return state
  }
}

function isSameDay(ts1, ts2) {
  if (!ts1 || !ts2) return false
  const d1 = new Date(ts1)
  const d2 = new Date(ts2)
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  )
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        dispatch({ type: 'HYDRATE', payload: JSON.parse(stored) })
      }
    } catch {}
  }, [])

  useEffect(() => {
    if (state.auth) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
      } catch {}
    }
  }, [state])

  useEffect(() => {
    if (state.onboardingComplete) {
      dispatch({ type: 'APPLY_DECAY' })
    }
  }, [state.onboardingComplete])

  const socialiteScore = calculateSocialiteScore(state.skillMatrix)
  const levelInfo = getLevelFromXp(state.user.totalXp)
  const completionRate7d =
    state.challenges.history.length > 0
      ? state.challenges.history.filter(
          (h) => Date.now() - h.completedAt < 7 * 24 * 60 * 60 * 1000
        ).length / 7
      : 0
  const motivationState = getMotivationState(completionRate7d, state.user.activeStreak)
  const isPro = state.subscription?.plan === 'pro'
  const freeChallengesUsed = state.challenges.completedAll.length

  const value = {
    state,
    dispatch,
    socialiteScore,
    levelInfo,
    motivationState,
    completionRate7d,
    isPro,
    freeChallengesUsed,
    STRIPE_PRO_LINK,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
