import { Routes, Route, Navigate } from 'react-router-dom'
import { useApp } from './context/AppContext'
import Landing from './pages/Landing'
import Terms from './pages/Terms'
import Pricing from './pages/Pricing'
import Onboarding from './pages/Onboarding'
import Home from './pages/Home'
import ChallengeView from './pages/ChallengeView'
import Reflection from './pages/Reflection'
import Profile from './pages/Profile'
import Coach from './pages/Coach'

export default function App() {
  const { state } = useApp()

  if (!state.auth) {
    return <Landing />
  }

  if (!state.termsAccepted) {
    return <Terms />
  }

  if (!state.planSelected) {
    return <Pricing />
  }

  if (!state.onboardingComplete) {
    return <Onboarding />
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/challenge" element={<ChallengeView />} />
      <Route path="/reflection" element={<Reflection />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/coach" element={<Coach />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
