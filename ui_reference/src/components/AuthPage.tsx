import { useState } from 'react'
import { Library, ArrowLeft, Eye, EyeOff, AlertCircle } from 'lucide-react'
import { demoUsers } from '../data'
import type { User } from '../App'
import type { Role } from '../data'

interface Props {
  mode: 'login' | 'register'
  onLogin: (user: User) => void
  onBack: () => void
  onSwitchMode: (mode: string) => void
}

const roleLabels: Record<Role, string> = {
  student: 'Student',
  librarian: 'Librarian',
  admin: 'Administrator',
}

export default function AuthPage({ mode, onLogin, onBack, onSwitchMode }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState<Role>('student')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    await new Promise((r) => setTimeout(r, 600))

    if (mode === 'login') {
      const match = demoUsers.find((u) => u.email === email && u.password === password)
      if (match) {
        onLogin({ name: match.name, email: match.email, role: match.role })
      } else {
        setError('Invalid email or password. Try the demo credentials below.')
        setLoading(false)
      }
    } else {
      if (!name.trim()) {
        setError('Please enter your full name.')
        setLoading(false)
        return
      }
      onLogin({ name: name.trim(), email, role })
    }
  }

  const fillDemo = (userRole: Role) => {
    const u = demoUsers.find((d) => d.role === userRole)!
    setEmail(u.email)
    setPassword(u.password)
    setError('')
  }

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border-r border-slate-800 flex-col p-12 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/8 rounded-full blur-[120px]" />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(51 65 85 / 0.6) 1px, transparent 0)`,
              backgroundSize: '36px 36px',
            }}
          />
        </div>

        <div className="relative z-10">
          <button onClick={onBack} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 transition-colors mb-16">
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </button>

          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-amber-400 rounded-xl flex items-center justify-center">
              <Library className="w-5 h-5 text-slate-950" strokeWidth={2.5} />
            </div>
            <span className="font-display text-2xl font-semibold text-slate-100">Bibliotech</span>
          </div>

          <h2 className="font-display text-4xl font-bold text-slate-100 mb-4 leading-tight">
            The library that<br />
            <em className="text-amber-400 not-italic">works for you</em>
          </h2>
          <p className="text-slate-400 leading-relaxed mb-10 text-sm">
            Access 12,400+ books, track your reading, and never miss a due date — all from one dashboard.
          </p>

          {/* Demo credentials */}
          <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5">
            <p className="text-xs font-semibold text-slate-400 mb-3 uppercase tracking-widest">Quick demo access</p>
            <div className="space-y-2">
              {demoUsers.map((u) => (
                <button
                  key={u.role}
                  onClick={() => { fillDemo(u.role); if (mode === 'register') onSwitchMode('login') }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors text-left group"
                >
                  <div>
                    <div className="text-xs font-semibold text-slate-200">{roleLabels[u.role]}</div>
                    <div className="text-xs text-slate-500 font-data">{u.email}</div>
                  </div>
                  <span className="text-xs text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">Use →</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Mobile back button */}
        <div className="lg:hidden w-full max-w-md mb-6">
          <button onClick={onBack} className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>

        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center">
              <Library className="w-4 h-4 text-slate-950" strokeWidth={2.5} />
            </div>
            <span className="font-display text-xl font-semibold text-slate-100">Bibliotech</span>
          </div>

          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold text-slate-100 mb-2">
              {mode === 'login' ? 'Welcome back' : 'Create account'}
            </h1>
            <p className="text-sm text-slate-500">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => onSwitchMode(mode === 'login' ? 'register' : 'login')}
                className="text-amber-400 hover:text-amber-300 transition-colors font-medium"
              >
                {mode === 'login' ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-2.5 p-3.5 bg-red-500/10 border border-red-500/20 rounded-lg mb-5">
              <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                  Full name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Arjun Sharma"
                  required
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 text-sm placeholder:text-slate-600 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-colors"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                required
                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 text-sm placeholder:text-slate-600 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-colors font-data"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full px-4 py-3 pr-11 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 text-sm placeholder:text-slate-600 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-colors font-data"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                  Role
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['student', 'librarian', 'admin'] as Role[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`py-2.5 px-3 rounded-lg border text-xs font-medium transition-all ${
                        role === r
                          ? 'border-amber-400 bg-amber-400/10 text-amber-400'
                          : 'border-slate-700 text-slate-500 hover:border-slate-600 hover:text-slate-300'
                      }`}
                    >
                      {roleLabels[r]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-amber-400 text-slate-950 rounded-lg font-semibold text-sm hover:bg-amber-300 transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                  {mode === 'login' ? 'Signing in…' : 'Creating account…'}
                </span>
              ) : mode === 'login' ? (
                'Sign in'
              ) : (
                'Create account'
              )}
            </button>
          </form>

          {/* Mobile demo hint */}
          <div className="lg:hidden mt-6 pt-5 border-t border-slate-800">
            <p className="text-xs text-slate-500 mb-3 font-semibold uppercase tracking-widest">Quick demo</p>
            <div className="flex flex-wrap gap-2">
              {demoUsers.map((u) => (
                <button
                  key={u.role}
                  onClick={() => { fillDemo(u.role); if (mode === 'register') onSwitchMode('login') }}
                  className="text-xs px-3 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-slate-400 hover:text-amber-400 hover:border-amber-400/30 transition-colors"
                >
                  {roleLabels[u.role]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
