import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useRef, useState } from 'react'
import { ReceiptText, Shield, ShieldOff } from 'lucide-react'
import ChartsSection from '../components/ChartsSection'
import HeaderBar from '../components/HeaderBar'
import InsightsSection from '../components/InsightsSection'
import LoadingDashboard from '../components/LoadingDashboard'
import RoleBanner from '../components/RoleBanner'
import SummaryCards from '../components/SummaryCards'
import TransactionForm from '../components/TransactionForm'
import TransactionsTable from '../components/TransactionsTable'
import AnimatedPanel from '../components/ui/AnimatedPanel'
import { useDashboard } from '../context/DashboardContext'

const MotionParagraph = motion.p
const MotionContainer = motion.div

export default function DashboardPage() {
  const {
    role,
    setRole,
    loading,
    summary,
    filters,
    insights,
    balanceTrendData,
    spendingByCategoryData,
    filteredTransactions,
    setSearch,
    setTypeFilter,
    toggleSortOrder,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useDashboard()

  const [editingTransaction, setEditingTransaction] = useState(null)
  const formContainerRef = useRef(null)

  const isAdmin = useMemo(() => role === 'admin', [role])

  const focusForm = () => {
    const formElement = formContainerRef.current
    if (!formElement) {
      return
    }

    formElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
    const firstField = formElement.querySelector('input, select, textarea')
    firstField?.focus()
  }

  const handleSubmit = (payload) => {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, payload)
      setEditingTransaction(null)
      return
    }

    addTransaction(payload)
  }

  const handleEmptyStateAction = () => {
    setEditingTransaction(null)

    if (isAdmin) {
      focusForm()
      return
    }

    setRole('admin')
    window.setTimeout(focusForm, 260)
  }

  if (loading) {
    return <LoadingDashboard />
  }

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:gap-7 sm:px-6 sm:py-9 lg:px-8">
      <HeaderBar />
      <RoleBanner role={role} />

      <SummaryCards summary={summary} />

      <ChartsSection
        balanceTrendData={balanceTrendData}
        spendingByCategoryData={spendingByCategoryData}
      />

      <InsightsSection insights={insights} />

      <AnimatedPanel
        as="section"
        delay={0.12}
        className="panel panel-hover rounded-3xl bg-gradient-to-br from-slate-500/6 via-transparent to-cyan-500/5 p-4 sm:p-6"
      >
        <div className="mb-4 flex flex-col gap-2 sm:mb-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="section-title inline-flex items-center gap-2 text-xl font-semibold">
            <ReceiptText size={20} className="text-emerald-500" />
            Transactions
          </h2>
          <AnimatePresence mode="wait" initial={false}>
            <MotionParagraph
              key={role}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center gap-1.5 text-sm text-muted"
            >
              {isAdmin ? (
                <Shield size={15} className="text-emerald-500" />
              ) : (
                <ShieldOff size={15} className="text-slate-500" />
              )}
              {isAdmin
                ? 'Admin mode: add, edit, and delete transactions.'
                : 'Viewer mode: read-only access.'}
            </MotionParagraph>
          </AnimatePresence>
        </div>

        <AnimatePresence initial={false}>
          {isAdmin && (
            <MotionContainer
              ref={formContainerRef}
              key="transaction-form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <TransactionForm
                key={editingTransaction?.id || 'new-transaction'}
                initialTransaction={editingTransaction}
                onSubmit={handleSubmit}
                onCancelEdit={() => setEditingTransaction(null)}
              />
            </MotionContainer>
          )}
        </AnimatePresence>

        <TransactionsTable
          transactions={filteredTransactions}
          filters={filters}
          setSearch={setSearch}
          setTypeFilter={setTypeFilter}
          toggleSortOrder={toggleSortOrder}
          onEdit={setEditingTransaction}
          onDelete={deleteTransaction}
          isAdmin={isAdmin}
          onAddTransaction={handleEmptyStateAction}
          emptyActionLabel={isAdmin ? 'Add Transaction' : 'Switch to Admin'}
        />
      </AnimatedPanel>
    </main>
  )
}
