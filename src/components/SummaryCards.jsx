import { ArrowDownCircle, ArrowUpCircle, Wallet } from 'lucide-react'
import { formatCurrency } from '../utils/formatters'
import AnimatedPanel from './ui/AnimatedPanel'

export default function SummaryCards({ summary }) {
  const cards = [
    {
      title: 'Total Balance',
      value: formatCurrency(summary.balance),
      icon: Wallet,
      tone: 'text-blue-500 bg-blue-500/15',
      bg: 'from-blue-500/18 via-cyan-400/10 to-transparent',
    },
    {
      title: 'Total Income',
      value: formatCurrency(summary.income),
      icon: ArrowUpCircle,
      tone: 'text-emerald-500 bg-emerald-500/15',
      bg: 'from-emerald-500/18 via-teal-400/10 to-transparent',
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(summary.expenses),
      icon: ArrowDownCircle,
      tone: 'text-rose-500 bg-rose-500/15',
      bg: 'from-rose-500/18 via-orange-400/10 to-transparent',
    },
  ]

  return (
    <section className="grid gap-4 md:gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <AnimatedPanel
            key={card.title}
            className={`panel panel-hover metric-shine animate-rise rounded-3xl bg-gradient-to-br p-5 sm:p-6 ${card.bg}`}
            delay={index * 0.06}
            hoverScale={1.015}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="section-kicker">{card.title}</h2>
              <span className={`rounded-xl p-2.5 ${card.tone}`}>
                <Icon size={18} />
              </span>
            </div>
            <p className="section-title text-3xl font-semibold tracking-tight sm:text-4xl">
              {card.value}
            </p>
            <p className="mt-1 text-xs font-medium tracking-wide text-muted">
              Updated from live transaction stream
            </p>
          </AnimatedPanel>
        )
      })}
    </section>
  )
}
