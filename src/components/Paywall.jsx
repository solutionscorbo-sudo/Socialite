import { Crown, Lock, Check } from 'lucide-react'
import { useApp } from '../context/AppContext'
import './Paywall.css'

const PRO_PERKS = [
  'Unlimited daily challenges',
  'All 50 micro-challenges unlocked',
  'Full Coach access',
  'Advanced skill analytics',
  'Voice & deep reflections',
]

export default function Paywall({ onDismiss }) {
  const { dispatch, STRIPE_PRO_LINK } = useApp()

  function handleUpgrade() {
    dispatch({ type: 'UPGRADE_TO_PRO' })
    window.open(STRIPE_PRO_LINK, '_blank')
  }

  return (
    <div className="paywall">
      <div className="paywall__backdrop" onClick={onDismiss} />
      <div className="paywall__sheet animate-slide-up">
        <div className="paywall__handle" />

        <div className="paywall__icon">
          <div className="paywall__icon-circle">
            <Lock size={28} />
          </div>
        </div>

        <h2 className="paywall__title">You've used your free challenge</h2>
        <p className="paywall__desc">
          Upgrade to Pro for unlimited challenges and full access to everything Socialite offers.
        </p>

        <div className="paywall__price-block">
          <Crown size={20} className="paywall__crown" />
          <span className="paywall__price">$9</span>
          <span className="paywall__price-period">/month</span>
        </div>

        <ul className="paywall__perks">
          {PRO_PERKS.map((perk, i) => (
            <li key={i}>
              <Check size={16} className="paywall__perk-check" />
              <span>{perk}</span>
            </li>
          ))}
        </ul>

        <button className="paywall__upgrade-btn" onClick={handleUpgrade}>
          Upgrade to Pro
        </button>

        {onDismiss && (
          <button className="paywall__dismiss" onClick={onDismiss}>
            Maybe later
          </button>
        )}
      </div>
    </div>
  )
}
