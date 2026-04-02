import {
  LayoutDashboard,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  UserRound,
} from 'lucide-react'
import { useDashboard } from '../context/DashboardContext'

export default function HeaderBar() {
  const { role, setRole, theme, toggleTheme } = useDashboard()

  return (
    <header className="panel panel-hover animate-rise rounded-3xl p-5 sm:p-7">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-start gap-4">
          <div className="rounded-2xl bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 p-3 text-emerald-500">
            <LayoutDashboard size={24} />
          </div>
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-500">
              <Sparkles size={13} />
              SaaS Performance View
            </div>
            <h1 className="section-title text-2xl font-semibold tracking-tight sm:text-3xl">
              Finance Dashboard
            </h1>
            <p className="mt-1 text-muted text-sm sm:text-base">
              Track balances, monitor trends, and manage transactions.
            </p>
          </div>
        </div>

        <div className="grid w-full max-w-xl gap-3 sm:grid-cols-2 xl:w-auto">
          <label className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]/70 px-3 py-2 text-sm text-[var(--text-main)]">
            {role === 'admin' ? <ShieldCheck size={16} /> : <UserRound size={16} />}
            <span className="font-medium">Role</span>
            <select
              value={role}
              onChange={(event) => setRole(event.target.value)}
              className="ml-auto rounded-md bg-transparent px-2 py-1 text-sm outline-none"
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          <button
            type="button"
            onClick={toggleTheme}
            className="btn btn-soft flex w-full items-center justify-center gap-2 border-[var(--border)] bg-[var(--bg-soft)]/70 text-sm"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </div>
    </header>
  )
}
