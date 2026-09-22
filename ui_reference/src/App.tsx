import { useState } from 'react'
import Landing from './components/Landing'
import AuthPage from './components/AuthPage'
import Dashboard from './components/Dashboard'
import type { Role } from './data'

export type View = 'landing' | 'login' | 'register' | 'dashboard'

export interface User {
  name: string
  email: string
  role: Role
}

export default function App() {
  const [view, setView] = useState<View>('landing')
  const [user, setUser] = useState<User | null>(null)

  const handleLogin = (userData: User) => {
    setUser(userData)
    setView('dashboard')
  }

  const handleLogout = () => {
    setUser(null)
    setView('landing')
  }

  if (view === 'landing') {
    return (
      <Landing
        onLogin={() => setView('login')}
        onRegister={() => setView('register')}
      />
    )
  }

  if (view === 'login' || view === 'register') {
    return (
      <AuthPage
        mode={view}
        onLogin={handleLogin}
        onBack={() => setView('landing')}
        onSwitchMode={(m) => setView(m as View)}
      />
    )
  }

  if (view === 'dashboard' && user) {
    return <Dashboard user={user} onLogout={handleLogout} />
  }

  return null
}
