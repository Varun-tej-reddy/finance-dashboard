import { PlusCircle, WalletCards } from 'lucide-react'
import { motion } from 'framer-motion'

const MotionIconWrap = motion.span

export default function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  actionDisabled = false,
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center sm:py-14">
      <MotionIconWrap
        initial={{ opacity: 0, scale: 0.88, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="rounded-3xl border border-[var(--border)] bg-gradient-to-br from-cyan-500/10 via-emerald-500/8 to-transparent p-4 text-cyan-500 shadow-md"
      >
        <WalletCards size={28} />
      </MotionIconWrap>
      <p className="text-lg font-semibold">{title}</p>
      <p className="max-w-md text-sm text-muted">{description}</p>

      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          disabled={actionDisabled}
          className={`btn inline-flex items-center gap-2 ${
            actionDisabled ? 'btn-soft cursor-not-allowed opacity-60' : 'btn-primary'
          }`}
        >
          <PlusCircle size={15} />
          {actionLabel}
        </button>
      )}
    </div>
  )
}
