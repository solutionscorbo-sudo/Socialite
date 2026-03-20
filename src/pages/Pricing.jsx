import { useState } from 'react'
import { Check, X, Zap, Crown } from 'lucide-react'
import { useApp } from '../context/AppContext'
import './Pricing.css'

const FREE_FEATURES = [
  { text: '1 challenge included', included: true },
  { text: 'Core 6 skill domains', included: true },
  { text: 'Basic reflection (text)', included: true },
  { text: 'Socialite Score tracking', included: true },
  { text: 'Unlimited challenges', included: false },
  { text: 'Coach access', included: false },
  { text: 'Advanced analytics', included: false },
  { text: 'All 50 challenges', included: false },
]

const PRO_FEATURES = [
  { text: 'Unlimited challenges', included: true },
  { text: 'All 50 micro-challenges', included: true },
  { text: 'Full Coach access', included: true },
  { text: 'Voice & deep reflections', included: true },
  { text: 'Advanced skill analytics', included: true },
  { text: 'All 6 skill domains', included: true },
  { text: 'Streak multipliers', included: true },
  { text: 'Priority new features', included: true },
]

export default function Pricing() {
  const { dispatch, STRIPE_PRO_LINK } = useApp()
  const [selected, setSelected] = useState('pro')

  function handleContinueFree() {
    dispatch({ type: 'SELECT_PLAN', payload: { plan: 'free' } })
  }

  function handleSelectPro() {
    dispatch({ type: 'SELECT_PLAN', payload: { plan: 'pro' } })
    window.open(STRIPE_PRO_LINK, '_blank')
  }

  return (
    <div className="pricing">
      <div className="pricing__header">
        <h1 className="pricing__title">Choose Your Plan</h1>
        <p className="pricing__subtitle">
          Start free or go unlimited. Upgrade anytime.
        </p>
      </div>

      <div className="pricing__cards">
        <button
          className={`pricing__card ${selected === 'free' ? 'pricing__card--selected' : ''}`}
          onClick={() => setSelected('free')}
        >
          <div className="pricing__card-header">
            <div className="pricing__plan-icon pricing__plan-icon--free">
              <Zap size={20} />
            </div>
            <div>
              <h3 className="pricing__plan-name">Free</h3>
              <p className="pricing__plan-desc">Try it out</p>
            </div>
          </div>
          <div className="pricing__price">
            <span className="pricing__amount">$0</span>
            <span className="pricing__period">/month</span>
          </div>
          <ul className="pricing__features">
            {FREE_FEATURES.map((f, i) => (
              <li key={i} className={!f.included ? 'pricing__feature--disabled' : ''}>
                {f.included
                  ? <Check size={16} className="pricing__check" />
                  : <X size={16} className="pricing__x" />
                }
                <span>{f.text}</span>
              </li>
            ))}
          </ul>
          {selected === 'free' && <div className="pricing__selected-indicator">Selected</div>}
        </button>

        <button
          className={`pricing__card pricing__card--pro ${selected === 'pro' ? 'pricing__card--selected' : ''}`}
          onClick={() => setSelected('pro')}
        >
          <div className="pricing__popular-badge">Most Popular</div>
          <div className="pricing__card-header">
            <div className="pricing__plan-icon pricing__plan-icon--pro">
              <Crown size={20} />
            </div>
            <div>
              <h3 className="pricing__plan-name">Pro</h3>
              <p className="pricing__plan-desc">Unlimited growth</p>
            </div>
          </div>
          <div className="pricing__price">
            <span className="pricing__amount">$9</span>
            <span className="pricing__period">/month</span>
          </div>
          <ul className="pricing__features">
            {PRO_FEATURES.map((f, i) => (
              <li key={i}>
                <Check size={16} className="pricing__check pricing__check--pro" />
                <span>{f.text}</span>
              </li>
            ))}
          </ul>
          {selected === 'pro' && <div className="pricing__selected-indicator pricing__selected-indicator--pro">Selected</div>}
        </button>
      </div>

      <div className="pricing__cta-area">
        {selected === 'pro' ? (
          <button className="pricing__cta pricing__cta--pro" onClick={handleSelectPro}>
            Get Pro — $9/month
          </button>
        ) : (
          <button className="pricing__cta pricing__cta--free" onClick={handleContinueFree}>
            Continue with Free
          </button>
        )}
        {selected === 'pro' && (
          <button className="pricing__skip" onClick={handleContinueFree}>
            No thanks, continue with Free
          </button>
        )}
        <p className="pricing__legal">
          Cancel anytime. Billed monthly via Stripe.
          {selected === 'free' && ' You can upgrade later from your profile.'}
        </p>
      </div>
    </div>
  )
}
