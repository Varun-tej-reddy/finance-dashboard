import { AnimatePresence, motion } from 'framer-motion'
import { Eye, ShieldCheck } from 'lucide-react'

const MotionBanner = motion.div

export default function RoleBanner({ role }) {
  const isAdmin = role === 'admin'

  const toneClasses = isAdmin
    ? 'border-emerald-500/35 bg-gradient-to-r from-emerald-500/16 via-emerald-400/10 to-transparent text-emerald-500'
    : 'border-blue-500/35 bg-gradient-to-r from-blue-500/16 via-cyan-400/10 to-transparent text-blue-500'

  return (
    <AnimatePresence mode="wait" initial={false}>
      <MotionBanner
        key={role}
        initial={{ opacity: 0, y: -8, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.985 }}
        transition={{ duration: 0.24 }}
        className={`panel rounded-2xl border px-4 py-3 sm:px-5 ${toneClasses}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide">
            {isAdmin ? <ShieldCheck size={16} /> : <Eye size={16} />}
            Current Role: {isAdmin ? 'Admin' : 'Viewer'}
          </div>
          <p className="text-xs font-medium sm:text-sm">
            {isAdmin
              ? 'You can add, edit, and delete transactions.'
              : 'You have read-only access to dashboard data.'}
          </p>
        </div>
      </MotionBanner>
    </AnimatePresence>
  )
}
