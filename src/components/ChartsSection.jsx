import { Activity, ChartPie } from 'lucide-react'
import {
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatCurrency } from '../utils/formatters'
import AnimatedPanel from './ui/AnimatedPanel'

const CATEGORY_COLORS = ['#22c55e', '#3b82f6', '#f97316', '#eab308', '#ef4444', '#14b8a6']

const tooltipStyle = {
  borderRadius: '0.9rem',
  border: '1px solid var(--border)',
  background: 'color-mix(in oklab, var(--bg-surface) 96%, var(--bg-soft))',
  boxShadow: '0 16px 36px rgba(15, 23, 42, 0.16)',
}

export default function ChartsSection({ balanceTrendData, spendingByCategoryData }) {
  return (
    <section className="grid gap-4 md:gap-5 xl:grid-cols-[2fr_1fr]">
      <AnimatedPanel
        className="panel panel-hover rounded-3xl bg-gradient-to-br from-cyan-500/8 via-blue-500/6 to-transparent p-5 sm:p-6"
        hoverScale={1.006}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="section-title inline-flex items-center gap-2 text-lg font-semibold">
            <Activity size={18} className="text-cyan-500" />
            Balance Trend
          </h3>
          <span className="chip bg-cyan-500/10 text-cyan-500">Line Chart</span>
        </div>
        <div className="h-72 w-full sm:h-80">
          <ResponsiveContainer>
            <LineChart data={balanceTrendData}>
              <defs>
                <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity={1} />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity={0.92} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="4 4" />
              <XAxis
                dataKey="date"
                stroke="var(--text-muted)"
                tickLine={false}
                axisLine={false}
              />
              <YAxis stroke="var(--text-muted)" tickLine={false} axisLine={false} />
              <Tooltip
                formatter={(value) => formatCurrency(value)}
                contentStyle={tooltipStyle}
              />
              <Line
                type="monotone"
                dataKey="balance"
                stroke="url(#balanceGradient)"
                strokeWidth={3}
                dot={{ r: 0 }}
                activeDot={{ r: 6, fill: '#06b6d4' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </AnimatedPanel>

      <AnimatedPanel
        className="panel panel-hover animate-rise rounded-3xl bg-gradient-to-br from-violet-500/10 via-fuchsia-500/6 to-transparent p-5 sm:p-6"
        delay={0.08}
        hoverScale={1.006}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="section-title inline-flex items-center gap-2 text-lg font-semibold">
            <ChartPie size={18} className="text-violet-500" />
            Spending by Category
          </h3>
          <span className="chip bg-violet-500/12 text-violet-500">Pie Chart</span>
        </div>
        <div className="h-72 w-full sm:h-80">
          {spendingByCategoryData.length === 0 ? (
            <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-[var(--border)] text-sm text-muted">
              No expense data available.
            </div>
          ) : (
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={spendingByCategoryData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={62}
                  outerRadius={102}
                  paddingAngle={4}
                  stroke="var(--bg-surface)"
                  strokeWidth={2}
                >
                  {spendingByCategoryData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={tooltipStyle}
                />
                <Legend
                  verticalAlign="bottom"
                  height={44}
                  iconType="circle"
                  wrapperStyle={{ fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </AnimatedPanel>
    </section>
  )
}
