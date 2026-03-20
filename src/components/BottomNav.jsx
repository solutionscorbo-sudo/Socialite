import { useLocation, useNavigate } from 'react-router-dom'
import { Home, Target, User, MessageCircle } from 'lucide-react'
import './BottomNav.css'

const tabs = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/challenge', icon: Target, label: 'Challenge' },
  { path: '/coach', icon: MessageCircle, label: 'Coach' },
  { path: '/profile', icon: User, label: 'Profile' },
]

export default function BottomNav() {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <nav className="bottom-nav">
      {tabs.map(({ path, icon: Icon, label }) => {
        const active = location.pathname === path
        return (
          <button
            key={path}
            className={`bottom-nav__tab ${active ? 'bottom-nav__tab--active' : ''}`}
            onClick={() => navigate(path)}
            aria-label={label}
          >
            <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
            <span className="bottom-nav__label">{label}</span>
          </button>
        )
      })}
    </nav>
  )
}
