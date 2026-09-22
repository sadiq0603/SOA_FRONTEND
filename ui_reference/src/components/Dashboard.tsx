import { useState } from 'react'
import {
  Library,
  BookOpen,
  Clock,
  AlertTriangle,
  DollarSign,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
  TrendingUp,
  ArrowUpRight,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  FileText,
  UserCheck,
  BookMarked,
  Layers,
} from 'lucide-react'
import type { User } from '../App'
import type { Role, RentalStatus } from '../data'
import { books, myRentals, myFines, members, recentActivity } from '../data'
import BookCatalog from './BookCatalog'

interface Props {
  user: User
  onLogout: () => void
}

type StudentPage = 'dashboard' | 'books' | 'rentals' | 'fines' | 'profile'
type LibrarianPage = 'dashboard' | 'books' | 'borrowings' | 'returns' | 'overdue' | 'members' | 'fines'
type AdminPage = 'dashboard' | 'books' | 'users' | 'librarians' | 'rentals' | 'fines' | 'reports' | 'settings'
type Page = StudentPage | LibrarianPage | AdminPage

const studentNav: { key: StudentPage; icon: React.ElementType; label: string }[] = [
  { key: 'dashboard', icon: BarChart3, label: 'Dashboard' },
  { key: 'books', icon: BookOpen, label: 'Browse Books' },
  { key: 'rentals', icon: BookMarked, label: 'My Rentals' },
  { key: 'fines', icon: DollarSign, label: 'Fines' },
  { key: 'profile', icon: UserCheck, label: 'Profile' },
]

const librarianNav: { key: LibrarianPage; icon: React.ElementType; label: string }[] = [
  { key: 'dashboard', icon: BarChart3, label: 'Dashboard' },
  { key: 'books', icon: BookOpen, label: 'Books' },
  { key: 'borrowings', icon: BookMarked, label: 'Borrowings' },
  { key: 'returns', icon: RotateCcw, label: 'Returns' },
  { key: 'overdue', icon: AlertTriangle, label: 'Overdue' },
  { key: 'members', icon: Users, label: 'Members' },
  { key: 'fines', icon: DollarSign, label: 'Fines' },
]

const adminNav: { key: AdminPage; icon: React.ElementType; label: string }[] = [
  { key: 'dashboard', icon: BarChart3, label: 'Dashboard' },
  { key: 'books', icon: BookOpen, label: 'Books' },
  { key: 'users', icon: Users, label: 'Users' },
  { key: 'librarians', icon: UserCheck, label: 'Librarians' },
  { key: 'rentals', icon: BookMarked, label: 'Rentals' },
  { key: 'fines', icon: DollarSign, label: 'Fines' },
  { key: 'reports', icon: FileText, label: 'Reports' },
  { key: 'settings', icon: Settings, label: 'Settings' },
]

const navForRole = (role: Role) => {
  if (role === 'student') return studentNav
  if (role === 'librarian') return librarianNav
  return adminNav
}

const roleColors: Record<Role, { bg: string; text: string; border: string }> = {
  student: { bg: 'bg-amber-400/15', text: 'text-amber-400', border: 'border-amber-400/30' },
  librarian: { bg: 'bg-sky-400/15', text: 'text-sky-400', border: 'border-sky-400/30' },
  admin: { bg: 'bg-violet-400/15', text: 'text-violet-400', border: 'border-violet-400/30' },
}

const statusConfig: Record<RentalStatus, { label: string; color: string; bg: string }> = {
  active: { label: 'Active', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  'due-soon': { label: 'Due Soon', color: 'text-amber-400', bg: 'bg-amber-400/10' },
  overdue: { label: 'Overdue', color: 'text-red-400', bg: 'bg-red-400/10' },
  returned: { label: 'Returned', color: 'text-slate-400', bg: 'bg-slate-700/50' },
}

function StatCard({ icon: Icon, label, value, sub, color = 'text-amber-400', trend }: {
  icon: React.ElementType
  label: string
  value: string | number
  sub?: string
  color?: string
  trend?: string
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 hover:border-slate-700 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${color === 'text-amber-400' ? 'bg-amber-400/10' : color === 'text-sky-400' ? 'bg-sky-400/10' : color === 'text-red-400' ? 'bg-red-400/10' : color === 'text-emerald-400' ? 'bg-emerald-400/10' : color === 'text-violet-400' ? 'bg-violet-400/10' : 'bg-slate-700'}`}>
          <Icon className={`w-4.5 h-4.5 ${color}`} />
        </div>
        {trend && (
          <span className="flex items-center gap-0.5 text-xs text-emerald-400">
            <TrendingUp className="w-3 h-3" />
            {trend}
          </span>
        )}
      </div>
      <div className="font-data text-2xl font-bold text-slate-100 mb-1">{value}</div>
      <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</div>
      {sub && <div className="text-xs text-slate-600 mt-1">{sub}</div>}
    </div>
  )
}

function StudentDashboard() {
  const activeCount = myRentals.filter((r) => r.status !== 'returned').length
  const overdue = myRentals.filter((r) => r.status === 'overdue').length
  const dueSoon = myRentals.filter((r) => r.status === 'due-soon').length
  const totalFines = myFines.filter((f) => f.status === 'unpaid').reduce((a, f) => a + f.amount, 0)
  const availableBooks = books.filter((b) => b.available > 0).length

  return (
    <div className="space-y-7">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-100 mb-1">Good morning!</h1>
        <p className="text-slate-500 text-sm">Here's an overview of your library activity.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BookOpen} label="Available Books" value={availableBooks} sub="in catalog" trend="+12" />
        <StatCard icon={BookMarked} label="Active Rentals" value={activeCount} color="text-sky-400" />
        <StatCard icon={Clock} label="Due Soon" value={dueSoon} color={dueSoon > 0 ? 'text-amber-400' : 'text-emerald-400'} />
        <StatCard icon={DollarSign} label="Outstanding Fines" value={`₹${totalFines.toFixed(2)}`} color={totalFines > 0 ? 'text-red-400' : 'text-emerald-400'} />
      </div>

      {overdue > 0 && (
        <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-red-400">Overdue return detected</p>
            <p className="text-xs text-red-400/70 mt-0.5">You have {overdue} overdue book{overdue > 1 ? 's' : ''}. Return them to avoid additional fines.</p>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Current borrowings */}
        <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-slate-200 text-sm">Current Borrowings</h3>
            <span className="text-xs text-slate-600">{activeCount} active</span>
          </div>
          <div className="space-y-3">
            {myRentals.map((rental) => {
              const status = statusConfig[rental.status]
              return (
                <div key={rental.id} className="flex items-center gap-4 p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors">
                  <div className="w-10 h-14 rounded-md bg-slate-700 overflow-hidden shrink-0">
                    <img
                      src={`https://images.unsplash.com/${books.find((b) => b.title.includes(rental.bookTitle.split(' ')[0]))?.coverPhoto || 'photo-1544947950-fa07a98d237f'}?w=80&h=112&fit=crop&auto=format`}
                      alt={rental.bookTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-200 truncate">{rental.bookTitle}</div>
                    <div className="text-xs text-slate-500">{rental.bookAuthor}</div>
                    <div className="text-xs text-slate-600 mt-1 font-data">Due: {rental.dueDate}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                      {status.label}
                    </span>
                    {rental.fine && (
                      <div className="text-xs text-red-400 mt-1">₹{rental.fine.toFixed(2)}</div>
                    )}
                  </div>
                </div>
              )
            })}
            {myRentals.length === 0 && (
              <div className="text-center py-8 text-slate-600 text-sm">No active rentals</div>
            )}
          </div>
        </div>

        {/* Recent activity + fine summary */}
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <h3 className="font-semibold text-slate-200 text-sm mb-4">Fine Summary</h3>
            <div className="space-y-3">
              {myFines.map((fine) => (
                <div key={fine.id} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                  <div>
                    <div className="text-xs font-medium text-slate-300 truncate max-w-[130px]">{fine.bookTitle}</div>
                    <div className="text-xs text-slate-600">{fine.date}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-data font-medium text-slate-200">₹{fine.amount.toFixed(2)}</div>
                    <span className={`text-xs font-medium ${fine.status === 'paid' ? 'text-emerald-400' : 'text-red-400'}`}>
                      {fine.status === 'paid' ? 'Paid' : 'Unpaid'}
                    </span>
                  </div>
                </div>
              ))}
              {myFines.length === 0 && <p className="text-xs text-slate-600 text-center py-4">No fines</p>}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <h3 className="font-semibold text-slate-200 text-sm mb-4">Quick actions</h3>
            <div className="space-y-2">
              {[
                { label: 'Browse catalog', icon: BookOpen },
                { label: 'View my rentals', icon: BookMarked },
                { label: 'Check fines', icon: DollarSign },
              ].map((a) => (
                <button key={a.label} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors text-left">
                  <a.icon className="w-4 h-4" />
                  {a.label}
                  <ChevronRight className="w-3.5 h-3.5 ml-auto" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function LibrarianDashboard() {
  const totalBooks = books.reduce((a, b) => a + b.total, 0)
  const availableBooks = books.reduce((a, b) => a + b.available, 0)
  const issuedBooks = totalBooks - availableBooks
  const overdueCount = myRentals.filter((r) => r.status === 'overdue').length

  return (
    <div className="space-y-7">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-100 mb-1">Librarian Dashboard</h1>
        <p className="text-slate-500 text-sm">Manage borrowings, returns, and overdue books.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BookOpen} label="Total Books" value={totalBooks} trend="+3" />
        <StatCard icon={CheckCircle2} label="Available" value={availableBooks} color="text-emerald-400" />
        <StatCard icon={BookMarked} label="Issued" value={issuedBooks} color="text-sky-400" />
        <StatCard icon={AlertTriangle} label="Overdue" value={overdueCount} color="text-red-400" />
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Recent borrowings */}
        <div className="lg:col-span-3 rounded-xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-slate-200 text-sm">Recent Activity</h3>
            <span className="text-xs text-amber-400 flex items-center gap-1">Live <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" /></span>
          </div>
          <div className="space-y-3">
            {recentActivity.map((a) => (
              <div key={a.id} className="flex items-center gap-3 py-2.5 border-b border-slate-800 last:border-0">
                <div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center shrink-0 text-xs font-semibold text-slate-400">
                  {a.user.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-300">
                    <span className="font-semibold">{a.user}</span>{' '}
                    <span className="text-slate-500">{a.action}</span>
                    {a.book !== '—' && <span className="font-medium"> {a.book}</span>}
                  </p>
                </div>
                <span className="text-xs text-slate-600 shrink-0">{a.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Member stats */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <h3 className="font-semibold text-slate-200 text-sm mb-4">Top Borrowers</h3>
            {members.filter((m) => m.role === 'student').slice(0, 4).map((m, i) => (
              <div key={m.id} className="flex items-center gap-3 py-2 border-b border-slate-800 last:border-0">
                <span className="text-xs font-data text-slate-600 w-4">{i + 1}</span>
                <div className="w-6 h-6 rounded-full bg-amber-400/20 flex items-center justify-center text-xs font-semibold text-amber-400">
                  {m.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-slate-300 truncate">{m.name}</div>
                </div>
                <span className="text-xs font-data text-slate-500">{m.totalBorrowed} books</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <h3 className="font-semibold text-slate-200 text-sm mb-3">Overdue Alert</h3>
            {myRentals.filter((r) => r.status === 'overdue').map((r) => (
              <div key={r.id} className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/15 rounded-lg">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-red-400">{r.bookTitle}</p>
                  <p className="text-xs text-red-400/60 mt-0.5">Due: {r.dueDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function AdminDashboard() {
  const totalUsers = members.length
  const totalBooks = books.reduce((a, b) => a + b.total, 0)
  const totalFines = myFines.reduce((a, f) => a + f.amount, 0)
  const activeRentals = myRentals.filter((r) => r.status !== 'returned').length

  return (
    <div className="space-y-7">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-100 mb-1">Admin Dashboard</h1>
        <p className="text-slate-500 text-sm">System-wide overview and management.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BookOpen} label="Total Books" value={totalBooks} trend="+18" />
        <StatCard icon={Users} label="Total Users" value={totalUsers} color="text-sky-400" trend="+5" />
        <StatCard icon={BookMarked} label="Active Rentals" value={activeRentals} color="text-violet-400" />
        <StatCard icon={DollarSign} label="Total Fines" value={`₹${totalFines.toFixed(2)}`} color="text-red-400" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* User table */}
        <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-slate-900 p-5 overflow-x-auto">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-slate-200 text-sm">All Users</h3>
            <button className="text-xs text-amber-400 flex items-center gap-1 hover:text-amber-300 transition-colors">
              View all <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="text-slate-600 border-b border-slate-800">
                <th className="pb-3 text-left font-medium uppercase tracking-wider">Name</th>
                <th className="pb-3 text-left font-medium uppercase tracking-wider">Role</th>
                <th className="pb-3 text-left font-medium uppercase tracking-wider">Rentals</th>
                <th className="pb-3 text-left font-medium uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => {
                const rc = roleColors[m.role]
                return (
                  <tr key={m.id} className="border-b border-slate-800/50 last:border-0 hover:bg-slate-800/30 transition-colors">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center text-xs font-semibold text-slate-300 shrink-0">
                          {m.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-slate-300">{m.name}</div>
                          <div className="text-slate-600 font-data">{m.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${rc.bg} ${rc.text} border ${rc.border}`}>
                        {m.role}
                      </span>
                    </td>
                    <td className="py-3 pr-4 font-data text-slate-400">{m.activeRentals}</td>
                    <td className="py-3">
                      <span className={`flex items-center gap-1.5 ${m.status === 'active' ? 'text-emerald-400' : 'text-red-400'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${m.status === 'active' ? 'bg-emerald-400' : 'bg-red-400'}`} />
                        {m.status}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* System actions */}
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <h3 className="font-semibold text-slate-200 text-sm mb-4">Quick actions</h3>
            <div className="space-y-2">
              {[
                { label: 'Add new book', icon: BookOpen },
                { label: 'Register librarian', icon: UserCheck },
                { label: 'Generate report', icon: FileText },
                { label: 'System settings', icon: Settings },
              ].map((a) => (
                <button key={a.label} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors text-left">
                  <a.icon className="w-4 h-4" />
                  {a.label}
                  <ChevronRight className="w-3.5 h-3.5 ml-auto" />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <h3 className="font-semibold text-slate-200 text-sm">System health</h3>
            </div>
            {[
              { label: 'Database', status: 'Operational' },
              { label: 'Auth service', status: 'Operational' },
              { label: 'Catalog sync', status: 'Syncing' },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                <span className="text-xs text-slate-500">{s.label}</span>
                <span className={`text-xs font-medium ${s.status === 'Operational' ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProfilePage({ user }: { user: User }) {
  return (
    <div className="space-y-7 max-w-2xl">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-100 mb-1">Profile</h1>
        <p className="text-slate-500 text-sm">Manage your account details.</p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-amber-400/20 border-2 border-amber-400/30 flex items-center justify-center text-2xl font-display font-bold text-amber-400">
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-100">{user.name}</h2>
            <p className="text-sm text-slate-500 font-data">{user.email}</p>
            <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-400/10 text-amber-400 border border-amber-400/20 capitalize">
              {user.role}
            </span>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-800/50 rounded-lg text-center">
            <div className="font-data text-2xl font-bold text-slate-100 mb-1">3</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">Active rentals</div>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-lg text-center">
            <div className="font-data text-2xl font-bold text-slate-100 mb-1">27</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">Books read</div>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-lg text-center">
            <div className="font-data text-2xl font-bold text-emerald-400 mb-1">₹3.00</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">Fines paid</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PlaceholderPage({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-14 h-14 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-5">
        <Layers className="w-6 h-6 text-slate-500" />
      </div>
      <h2 className="font-display text-2xl font-bold text-slate-200 mb-2">{title}</h2>
      <p className="text-sm text-slate-500 max-w-sm">{desc}</p>
    </div>
  )
}

export default function Dashboard({ user, onLogout }: Props) {
  const [page, setPage] = useState<Page>('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const nav = navForRole(user.role)
  const rc = roleColors[user.role]

  const renderPage = () => {
    if (page === 'books') return <BookCatalog />
    if (page === 'dashboard') {
      if (user.role === 'student') return <StudentDashboard />
      if (user.role === 'librarian') return <LibrarianDashboard />
      return <AdminDashboard />
    }
    if (page === 'profile') return <ProfilePage user={user} />
    const pageLabels: Record<string, string> = {
      rentals: 'My Rentals', fines: 'Fines', borrowings: 'Borrowings', returns: 'Returns',
      overdue: 'Overdue Books', members: 'Members', users: 'Users', librarians: 'Librarians',
      reports: 'Reports', settings: 'Settings',
    }
    return <PlaceholderPage title={pageLabels[page] ?? page} desc="This section is part of the full backend-connected app. Connect your Spring Boot microservice to see live data." />
  }

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      {/* Sidebar overlay (mobile) */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 flex flex-col w-64 bg-slate-900 border-r border-slate-800 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-slate-800">
          <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center shrink-0">
            <Library className="w-4 h-4 text-slate-950" strokeWidth={2.5} />
          </div>
          <span className="font-display text-lg font-semibold text-slate-100">Bibliotech</span>
          <button className="lg:hidden ml-auto text-slate-500 hover:text-slate-300" onClick={() => setSidebarOpen(false)}>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User badge */}
        <div className="mx-4 my-4 p-3 rounded-lg bg-slate-800/60 border border-slate-700/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-amber-400/20 flex items-center justify-center text-sm font-semibold text-amber-400 shrink-0">
              {user.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-slate-200 truncate">{user.name}</div>
              <span className={`text-xs font-medium ${rc.text} capitalize`}>{user.role}</span>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-1 space-y-0.5">
          {nav.map(({ key, icon: Icon, label }) => (
            <button
              key={key}
              onClick={() => { setPage(key as Page); setSidebarOpen(false) }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all text-left ${
                page === key
                  ? 'bg-amber-400/15 text-amber-400 font-semibold'
                  : 'text-slate-500 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
              {page === key && <ChevronRight className="w-3.5 h-3.5 ml-auto" />}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-slate-800">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-600 hover:text-red-400 hover:bg-red-400/10 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center gap-4 px-6 py-4 border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm shrink-0">
          <button
            className="lg:hidden text-slate-500 hover:text-slate-300 transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h2 className="text-sm font-semibold text-slate-200 capitalize">
              {nav.find((n) => n.key === page)?.label ?? 'Dashboard'}
            </h2>
          </div>
          <span className={`hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${rc.bg} ${rc.text} border ${rc.border} capitalize`}>
            {user.role}
          </span>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 max-w-7xl">{renderPage()}</div>
        </main>
      </div>
    </div>
  )
}
