import { useRef, useState, useEffect, useCallback } from 'react'
import { useApp } from '../context/AppContext'
import './Terms.css'

export default function Terms() {
  const { dispatch } = useApp()
  const [scrolledToBottom, setScrolledToBottom] = useState(false)
  const contentRef = useRef(null)

  const checkIfScrollable = useCallback(() => {
    const el = contentRef.current
    if (!el) return
    if (el.scrollHeight <= el.clientHeight + 10) {
      setScrolledToBottom(true)
    }
  }, [])

  useEffect(() => {
    checkIfScrollable()
    window.addEventListener('resize', checkIfScrollable)
    return () => window.removeEventListener('resize', checkIfScrollable)
  }, [checkIfScrollable])

  function handleScroll() {
    const el = contentRef.current
    if (!el) return
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 60
    if (nearBottom) setScrolledToBottom(true)
  }

  function handleAccept() {
    dispatch({ type: 'ACCEPT_TERMS' })
  }

  return (
    <div className="terms">
      <header className="terms__header">
        <div className="terms__logo">
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <rect width="44" height="44" rx="12" fill="url(#t-logo)" />
            <path d="M14 30 C14 20, 22 12, 22 12 C22 12, 30 20, 30 30" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <circle cx="22" cy="17" r="3.5" fill="white" opacity="0.9" />
            <defs>
              <linearGradient id="t-logo" x1="0" y1="0" x2="44" y2="44">
                <stop offset="0%" stopColor="#6C5CE7" />
                <stop offset="100%" stopColor="#00CEC9" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <h1 className="terms__title">Before You Begin</h1>
        <p className="terms__subtitle">
          Please read this carefully. By tapping "I Agree," you confirm you have
          read and understood the following.
        </p>
      </header>

      <div className="terms__content" ref={contentRef} onScroll={handleScroll}>
        <section className="terms__section">
          <h2>1. What Socialite Is</h2>
          <p>
            Socialite is a personal development and self-improvement app designed
            to help you practice social skills through daily micro-challenges,
            habit building, and guided reflection. It is a tool for personal
            growth — like a gym for social confidence.
          </p>
        </section>

        <section className="terms__section">
          <h2>2. What Socialite Is Not</h2>
          <p>
            Socialite is <strong>not</strong> a medical product, mental health
            treatment, or clinical service.
          </p>
          <ul>
            <li>
              Socialite does not diagnose, treat, or assess any mental health
              condition
            </li>
            <li>
              Socialite is not a substitute for professional mental health care,
              therapy, or counseling
            </li>
            <li>
              The "Coach" feature provides motivational prompts and
              habit-building guidance — it is not a licensed therapist,
              psychologist, or medical professional
            </li>
            <li>
              Nothing in this app should be interpreted as clinical advice
            </li>
          </ul>
          <div className="terms__callout terms__callout--important">
            <span className="terms__callout-icon">⚠️</span>
            <p>
              If you are experiencing a mental health crisis, thoughts of
              self-harm, or symptoms of a serious mental health condition, please
              contact a qualified mental health professional or call a crisis
              helpline immediately.
            </p>
          </div>
        </section>

        <section className="terms__section">
          <h2>3. Your Data & Privacy</h2>
          <p>
            Socialite takes your privacy seriously. Here is exactly what we
            collect and why:
          </p>
          <div className="terms__table">
            <div className="terms__table-row terms__table-row--header">
              <span>Permission</span>
              <span>Why We Ask</span>
              <span>Required?</span>
            </div>
            <div className="terms__table-row">
              <span>Notifications</span>
              <span>To deliver your daily challenge at the right time</span>
              <span>Optional (recommended)</span>
            </div>
            <div className="terms__table-row">
              <span>Microphone</span>
              <span>To record voice memo reflections you choose to submit</span>
              <span>Optional</span>
            </div>
            <div className="terms__table-row">
              <span>Camera / Photos</span>
              <span>To submit photo proof for challenges you choose to document</span>
              <span>Optional</span>
            </div>
            <div className="terms__table-row">
              <span>Location</span>
              <span>To suggest contextually relevant challenges. Never stored — only used to infer context in the moment</span>
              <span>Optional</span>
            </div>
            <div className="terms__table-row">
              <span>Calendar</span>
              <span>To detect social events and pre-load relevant challenges</span>
              <span>Optional</span>
            </div>
          </div>
          <p>
            You can use Socialite without granting any optional permissions.
            Declining these permissions limits personalization but does not
            remove core functionality.
          </p>
          <p>
            <strong>
              We do not sell your personal data. We do not share your reflection
              content with third parties.
            </strong>{' '}
            Full details are in our{' '}
            <a
              href="https://socialite.app/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="terms__link"
            >
              Privacy Policy
            </a>
            .
          </p>
        </section>

        <section className="terms__section">
          <h2>4. Challenges & Your Wellbeing</h2>
          <p>
            Socialite challenges are designed to be low-stakes and voluntary. You
            should know:
          </p>
          <ul>
            <li>
              You can skip any challenge at any time, for any reason, with no
              penalty
            </li>
            <li>
              Challenges are designed for adults in generally good mental health
            </li>
            <li>
              If any challenge causes significant distress, skip it and consider
              speaking with a professional
            </li>
            <li>
              The app is designed to be used at your own pace — there is no
              pressure to perform
            </li>
          </ul>
        </section>

        <section className="terms__section">
          <h2>5. Subscriptions & Billing</h2>
          <p>
            Socialite offers a free tier with genuine standalone value. If you
            choose to upgrade:
          </p>
          <ul>
            <li>Subscriptions are billed through your Apple ID</li>
            <li>
              You can cancel at any time in your Apple ID subscription settings
            </li>
            <li>
              Free tier features will never be moved behind a paywall after
              you've accessed them
            </li>
            <li>
              Pricing and included features are clearly listed before any
              purchase is confirmed
            </li>
          </ul>
        </section>

        <section className="terms__section">
          <h2>6. Age Requirement</h2>
          <p>
            Socialite is intended for users <strong>18 years of age or older</strong>.
            By agreeing, you confirm you are at least 18.
          </p>
        </section>

        <section className="terms__section">
          <h2>7. Acceptance</h2>
          <p>By tapping "I Agree & Continue," you confirm that:</p>
          <ul>
            <li>You have read and understood this disclaimer</li>
            <li>
              You understand Socialite is a personal development tool, not a
              clinical or medical service
            </li>
            <li>
              You consent to the data practices described above, subject to your
              individual permission choices
            </li>
            <li>You are 18 years of age or older</li>
          </ul>
        </section>

        <section className="terms__section terms__section--footer">
          <p className="terms__footer-text">
            Socialite is not affiliated with or endorsed by any mental health
            organization. For mental health support, visit{' '}
            <a
              href="https://www.nami.org"
              target="_blank"
              rel="noopener noreferrer"
              className="terms__link"
            >
              NAMI.org
            </a>{' '}
            or call/text{' '}
            <a href="tel:988" className="terms__link terms__link--bold">
              988
            </a>{' '}
            (Suicide & Crisis Lifeline, US).
          </p>
          <p className="terms__version">Version 1.0</p>
        </section>
      </div>

      <div className="terms__footer-bar">
        {!scrolledToBottom && (
          <p className="terms__scroll-hint">Scroll to read all terms</p>
        )}
        <button
          className={`terms__accept-btn ${scrolledToBottom ? 'terms__accept-btn--ready' : ''}`}
          onClick={handleAccept}
          disabled={!scrolledToBottom}
        >
          I Agree & Continue
        </button>
      </div>
    </div>
  )
}
