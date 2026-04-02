import {
  ArrowDownUp,
  CalendarDays,
  CircleDollarSign,
  FolderKanban,
  Lock,
  Pencil,
  Search,
  Tag,
  Trash2,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { formatCurrency, formatDate, toTitleCase } from '../utils/formatters'
import EmptyState from './ui/EmptyState'

const MotionRow = motion.tr
const MotionDiv = motion.div
const MotionSpan = motion.span

export default function TransactionsTable({
  transactions,
  filters,
  setSearch,
  setTypeFilter,
  toggleSortOrder,
  onEdit,
  onDelete,
  isAdmin,
  onAddTransaction,
  emptyActionLabel,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)]">
      <div className="flex flex-col gap-3 border-b border-[var(--border)] bg-[var(--bg-soft)]/32 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-md">
          <Search
            size={16}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted"
          />
          <input
            type="text"
            value={filters.search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search category, description, or date"
            className="control control-with-icon py-2 pr-3"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={filters.type}
            onChange={(event) => setTypeFilter(event.target.value)}
            className="control w-auto min-w-[9rem]"
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <button
            type="button"
            onClick={toggleSortOrder}
            className="btn btn-soft inline-flex items-center gap-2 border-[var(--border)]"
          >
            <ArrowDownUp size={16} />
            Sort Amount: {filters.sortOrder === 'desc' ? 'High to Low' : 'Low to High'}
          </button>
        </div>
      </div>

      {transactions.length === 0 ? (
        <EmptyState
          title="No transactions found"
          description="Try changing your search or filter settings. You can also create a transaction to get started."
          actionLabel={emptyActionLabel}
          onAction={onAddTransaction}
        />
      ) : (
        <div className="scroll-x">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[var(--bg-soft)]/58 text-[var(--text-main)]">
              <tr>
                <th className="px-4 py-3.5 font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={14} className="text-muted" />
                    Date
                  </span>
                </th>
                <th className="px-4 py-3.5 font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <CircleDollarSign size={14} className="text-muted" />
                    Amount
                  </span>
                </th>
                <th className="px-4 py-3.5 font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <FolderKanban size={14} className="text-muted" />
                    Category
                  </span>
                </th>
                <th className="px-4 py-3.5 font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <Tag size={14} className="text-muted" />
                    Type
                  </span>
                </th>
                <th className="px-4 py-3.5 font-semibold">Description</th>
                <th className="px-4 py-3.5 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {transactions.map((transaction) => (
                  <MotionRow
                    key={transaction.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="border-t border-[var(--border)] transition-colors hover:bg-[var(--bg-soft)]/40"
                  >
                    <td className="whitespace-nowrap px-4 py-3">{formatDate(transaction.date)}</td>
                    <td className="px-4 py-3 font-semibold">
                      <span
                        className={
                          transaction.type === 'income' ? 'text-emerald-500' : 'text-rose-500'
                        }
                      >
                        {transaction.type === 'income' ? '+' : '-'}
                      </span>
                      {formatCurrency(transaction.amount)}
                    </td>
                    <td className="px-4 py-3">{transaction.category}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`chip ${
                          transaction.type === 'income'
                            ? 'bg-emerald-500/15 text-emerald-500'
                            : 'bg-rose-500/15 text-rose-500'
                        }`}
                      >
                        {toTitleCase(transaction.type)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted">{transaction.description}</td>
                    <td className="px-4 py-3">
                      <AnimatePresence mode="wait" initial={false}>
                        {isAdmin ? (
                          <MotionDiv
                            key="admin-actions"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18 }}
                            className="flex items-center gap-2 whitespace-nowrap"
                          >
                            <button
                              type="button"
                              onClick={() => onEdit(transaction)}
                              className="btn btn-soft inline-flex items-center gap-1 border-[var(--border)] px-2.5 py-1.5 text-xs"
                            >
                              <Pencil size={12} />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (window.confirm('Delete this transaction?')) {
                                  onDelete(transaction.id)
                                }
                              }}
                              className="btn btn-danger inline-flex items-center gap-1 px-2.5 py-1.5 text-xs"
                            >
                              <Trash2 size={12} />
                              Delete
                            </button>
                          </MotionDiv>
                        ) : (
                          <MotionSpan
                            key="viewer-actions"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18 }}
                            className="chip bg-[var(--bg-soft)] text-muted"
                          >
                            <Lock size={11} />
                            Viewer mode
                          </MotionSpan>
                        )}
                      </AnimatePresence>
                    </td>
                  </MotionRow>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
