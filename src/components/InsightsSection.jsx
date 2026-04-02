import {
  ArrowDown,
  ArrowUp,
  BadgeDollarSign,
  CalendarRange,
  PiggyBank,
  Tags,
} from 'lucide-react'
import { formatCurrency } from '../utils/formatters'
import AnimatedPanel from './ui/AnimatedPanel'

export default function InsightsSection({ insights }) {
  const isIncrease = insights.monthDelta > 0
  const changeLabel = `${Math.abs(insights.monthChangePercentage).toFixed(1)}%`
  const savingsTone =
    insights.savingsRate >= 0 ? 'bg-emerald-500/15 text-emerald-500' : 'bg-rose-500/15 text-rose-500'

  const cards = [
    {
      title: 'Highest Spending Category',
      value: insights.highestSpendingCategory,
      detail: `${formatCurrency(insights.highestSpendingValue)} (${Math.abs(
        insights.highestCategoryShare,
      ).toFixed(1)}% of ${insights.currentMonthLabel} expenses)`,
      icon: Tags,
      tone: 'text-orange-500 bg-orange-500/15',
      bg: 'from-orange-500/18 via-amber-400/10 to-transparent',
    },
    {
      title: 'Total Monthly Expenses',
      value: formatCurrency(insights.currentMonthExpenses),
      detail: `${insights.currentMonthLabel} • Avg/day ${formatCurrency(
        insights.averageDailyExpense,
      )}`,
      icon: BadgeDollarSign,
      tone: 'text-rose-500 bg-rose-500/15',
      bg: 'from-rose-500/18 via-pink-400/10 to-transparent',
    },
    {
      title: 'Month-over-Month Comparison',
      value: `${isIncrease ? '+' : '-'}${changeLabel}`,
      detail: `${formatCurrency(insights.currentMonthExpenses)} vs ${formatCurrency(
        insights.lastMonthExpenses,
      )} (${insights.currentMonthLabel} vs ${insights.previousMonthLabel})`,
      icon: CalendarRange,
      tone: 'text-violet-500 bg-violet-500/15',
      trend: isIncrease,
      bg: 'from-indigo-500/18 via-violet-400/10 to-transparent',
    },
    {
      title: 'Savings Rate',
      value: `${insights.savingsRate.toFixed(1)}%`,
      detail: `${formatCurrency(insights.currentMonthIncome)} income in ${insights.currentMonthLabel}`,
      icon: PiggyBank,
      tone: savingsTone,
      bg: 'from-emerald-500/18 via-cyan-400/10 to-transparent',
      trend: insights.savingsRate >= 0,
    },
  ]

  return (
    <section className="grid gap-4 md:gap-5 lg:grid-cols-2 2xl:grid-cols-4">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <AnimatedPanel
            key={card.title}
            className={`panel panel-hover animate-rise rounded-3xl bg-gradient-to-br p-5 sm:p-6 ${card.bg}`}
            delay={index * 0.06}
            hoverScale={1.012}
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="section-kicker">{card.title}</h3>
              <span className={`rounded-xl p-2.5 ${card.tone}`}>
                <Icon size={18} />
              </span>
            </div>

            <div className="flex items-center gap-2">
              <p className="section-title text-2xl font-semibold sm:text-3xl">{card.value}</p>
              {(card.title === 'Month-over-Month Comparison' || card.title === 'Savings Rate') && (
                <span
                  className={`chip ${
                    card.trend
                      ? 'bg-rose-500/15 text-rose-500'
                      : 'bg-emerald-500/15 text-emerald-500'
                  }`}
                >
                  {card.trend ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                </span>
              )}
            </div>

            <p className="mt-2 text-sm text-muted">{card.detail}</p>
          </AnimatedPanel>
        )
      })}
    </section>
  )
}
