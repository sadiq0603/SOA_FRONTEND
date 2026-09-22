import {
  BookOpen,
  Users,
  BarChart3,
  ChevronRight,
  Library,
  Search,
  Clock,
  Shield,
  Star,
  ArrowRight,
  BookMarked,
  TrendingUp,
} from 'lucide-react'

interface Props {
  onLogin: () => void
  onRegister: () => void
}

const features = [
  {
    icon: BookOpen,
    role: 'Student',
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
    border: 'border-amber-400/20',
    headline: 'Discover & borrow',
    points: ['Search 12,000+ books', 'Track due dates', 'Manage your rentals', 'View fine history'],
  },
  {
    icon: Users,
    role: 'Librarian',
    color: 'text-sky-400',
    bg: 'bg-sky-400/10',
    border: 'border-sky-400/20',
    headline: 'Operate & oversee',
    points: ['Process borrowings', 'Manage returns', 'Track overdue books', 'Handle fine collection'],
  },
  {
    icon: BarChart3,
    role: 'Administrator',
    color: 'text-violet-400',
    bg: 'bg-violet-400/10',
    border: 'border-violet-400/20',
    headline: 'Manage & analyze',
    points: ['User management', 'System reports', 'Inventory control', 'Settings & config'],
  },
]

const stats = [
  { value: '12,400+', label: 'Books catalogued' },
  { value: '3,200+', label: 'Active students' },
  { value: '98.4%', label: 'Return rate' },
  { value: '< 2min', label: 'Average checkout' },
]

const steps = [
  { n: '01', icon: Search, title: 'Search the catalog', desc: 'Browse by title, author, genre, or availability in seconds.' },
  { n: '02', icon: BookMarked, title: 'Reserve or borrow', desc: 'Borrow on-site or place a reservation from your device.' },
  { n: '03', icon: Clock, title: 'Track your timeline', desc: 'Receive reminders before due dates so you never incur a fine.' },
  { n: '04', icon: TrendingUp, title: 'Build your history', desc: 'Every book you read contributes to your academic reading profile.' },
]

export default function Landing({ onLogin, onRegister }: Props) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-10 py-4 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center shrink-0">
            <Library className="w-4.5 h-4.5 text-slate-950" strokeWidth={2.5} />
          </div>
          <span className="font-display text-xl font-semibold tracking-tight">Bibliotech</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onLogin}
            className="hidden sm:block text-sm text-slate-400 hover:text-slate-100 transition-colors px-3 py-1.5"
          >
            Sign in
          </button>
          <button
            onClick={onRegister}
            className="text-sm px-4 py-2 bg-amber-400 text-slate-950 rounded-lg font-semibold hover:bg-amber-300 transition-colors"
          >
            Get started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Ambient blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-amber-500/8 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-violet-600/8 rounded-full blur-[100px]" />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(51 65 85 / 0.5) 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-400/10 border border-amber-400/25 rounded-full text-amber-400 text-xs font-medium mb-8 tracking-wide uppercase">
            <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
            College Library Management System
          </div>

          <h1 className="font-display font-bold leading-none tracking-tight mb-6">
            <span className="block text-slate-100 text-5xl md:text-7xl lg:text-8xl">Your college</span>
            <span className="block text-5xl md:text-7xl lg:text-8xl">
              <em className="text-amber-400 not-italic">library,</em>{' '}
              <span className="text-slate-100">reimagined</span>
            </span>
          </h1>

          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Bibliotech connects students, librarians, and administrators in one seamless digital experience. Browse, borrow, and manage with confidence — from any device.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onRegister}
              className="flex items-center gap-2 px-6 py-3 bg-amber-400 text-slate-950 rounded-lg font-semibold hover:bg-amber-300 transition-all group w-full sm:w-auto justify-center"
            >
              Create your account
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={onLogin}
              className="flex items-center gap-2 px-6 py-3 border border-slate-700 text-slate-300 rounded-lg font-medium hover:border-slate-500 hover:text-slate-100 transition-all w-full sm:w-auto justify-center"
            >
              Sign in to your account
            </button>
          </div>

          {/* Demo hint */}
          <p className="mt-5 text-xs text-slate-600">
            Demo: student@college.edu / student123 &nbsp;·&nbsp; librarian@college.edu / lib123 &nbsp;·&nbsp; admin@college.edu / admin123
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-slate-800 bg-slate-900/50">
        <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-3xl md:text-4xl font-bold text-amber-400 mb-1">{s.value}</div>
              <div className="text-sm text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Role features */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-widest text-slate-500 mb-3">Built for every role</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-100">
              One system. Three perspectives.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.role}
                className={`rounded-2xl border ${f.border} bg-slate-900/60 p-7 hover:bg-slate-900 transition-colors group`}
              >
                <div className={`w-11 h-11 ${f.bg} ${f.border} border rounded-xl flex items-center justify-center mb-5`}>
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <div className={`text-xs font-semibold ${f.color} mb-1.5 uppercase tracking-widest`}>{f.role}</div>
                <h3 className="text-xl font-display font-semibold text-slate-100 mb-4">{f.headline}</h3>
                <ul className="space-y-2.5">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm text-slate-400">
                      <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 bg-slate-900/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-widest text-slate-500 mb-3">Student flow</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-100">
              From search to shelf in minutes
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div key={step.n} className="relative">
                <div className="font-data text-5xl font-bold text-slate-800 mb-3 leading-none">{step.n}</div>
                <div className="w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center mb-3">
                  <step.icon className="w-4.5 h-4.5 text-amber-400" />
                </div>
                <h4 className="font-semibold text-slate-200 mb-1.5">{step.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured books preview */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-500 mb-2">Popular right now</p>
              <h2 className="font-display text-4xl font-bold text-slate-100">Trending titles</h2>
            </div>
            <button onClick={onLogin} className="text-sm text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1">
              Browse catalog <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { title: 'The Name of the Wind', author: 'P. Rothfuss', photo: 'photo-1544947950-fa07a98d237f', rating: 4.8 },
              { title: 'Atomic Habits', author: 'James Clear', photo: 'photo-1512820790803-83ca734da794', rating: 4.9 },
              { title: 'Sapiens', author: 'Y. N. Harari', photo: 'photo-1481627834876-b7833e8f5570', rating: 4.6 },
              { title: 'Thinking, Fast and Slow', author: 'D. Kahneman', photo: 'photo-1507842217343-583bb7270b66', rating: 4.5 },
            ].map((b) => (
              <div key={b.title} className="group cursor-pointer" onClick={onLogin}>
                <div className="aspect-[3/4] rounded-xl overflow-hidden bg-slate-800 mb-3">
                  <img
                    src={`https://images.unsplash.com/${b.photo}?w=300&h=400&fit=crop&auto=format`}
                    alt={b.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="text-xs font-medium text-slate-300 leading-snug mb-0.5 truncate">{b.title}</div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">{b.author}</span>
                  <span className="flex items-center gap-0.5 text-xs text-amber-400">
                    <Star className="w-3 h-3 fill-amber-400" />
                    {b.rating}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-amber-400/5 rounded-2xl" />
            <div className="relative z-10">
              <Shield className="w-10 h-10 text-amber-400 mx-auto mb-5" />
              <h2 className="font-display text-4xl font-bold text-slate-100 mb-4">
                Ready to get started?
              </h2>
              <p className="text-slate-400 mb-8 text-base leading-relaxed">
                Join thousands of students who manage their reading life with Bibliotech. Sign up free and explore the catalog in seconds.
              </p>
              <button
                onClick={onRegister}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-amber-400 text-slate-950 rounded-lg font-semibold hover:bg-amber-300 transition-colors text-sm"
              >
                Create your account
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-amber-400 rounded flex items-center justify-center">
              <Library className="w-3.5 h-3.5 text-slate-950" strokeWidth={2.5} />
            </div>
            <span className="font-display text-sm font-semibold text-slate-400">Bibliotech</span>
          </div>
          <p className="text-xs text-slate-600">© 2026 Bibliotech College Library System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
