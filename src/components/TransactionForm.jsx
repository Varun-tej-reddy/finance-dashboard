import { useState } from 'react'
import {
  CalendarDays,
  CircleDollarSign,
  Layers3,
  ListFilter,
  MessageSquareText,
  PenSquare,
} from 'lucide-react'

const categories = [
  'Salary',
  'Freelance',
  'Groceries',
  'Utilities',
  'Transport',
  'Dining',
  'Entertainment',
  'Health',
  'Investments',
  'Other',
]

const getDefaultState = () => ({
  date: new Date().toISOString().slice(0, 10),
  amount: '',
  category: 'Groceries',
  type: 'expense',
  description: '',
})

const getStateFromTransaction = (transaction) => {
  if (!transaction) {
    return getDefaultState()
  }

  return {
    date: transaction.date,
    amount: String(transaction.amount),
    category: transaction.category,
    type: transaction.type,
    description: transaction.description,
  }
}

export default function TransactionForm({
  initialTransaction,
  onSubmit,
  onCancelEdit,
}) {
  const [formState, setFormState] = useState(() =>
    getStateFromTransaction(initialTransaction),
  )
  const [error, setError] = useState('')

  const isEditing = Boolean(initialTransaction)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!formState.date || !formState.category || Number(formState.amount) <= 0) {
      setError('Please enter a valid date, category, and amount greater than 0.')
      return
    }

    setError('')

    onSubmit({
      ...formState,
      amount: Number(formState.amount),
      description: formState.description.trim() || `${formState.category} transaction`,
    })

    if (!isEditing) {
      setFormState(getDefaultState())
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="panel mb-5 rounded-2xl border border-[var(--border)] bg-gradient-to-br from-emerald-500/8 via-cyan-500/4 to-transparent p-4 sm:p-5"
    >
      <h3 className="mb-4 inline-flex items-center gap-2 text-base font-semibold">
        <PenSquare size={16} className="text-emerald-500" />
        {isEditing ? 'Edit Transaction' : 'Add Transaction'}
      </h3>

      <div className="grid gap-3 sm:gap-4 md:grid-cols-2 xl:grid-cols-5">
        <label className="flex flex-col gap-1 text-sm">
          <span className="inline-flex items-center gap-1.5 font-medium text-muted">
            <CalendarDays size={14} />
            Date
          </span>
          <input
            type="date"
            name="date"
            value={formState.date}
            onChange={handleChange}
            className="control"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="inline-flex items-center gap-1.5 font-medium text-muted">
            <CircleDollarSign size={14} />
            Amount
          </span>
          <input
            type="number"
            min="1"
            step="0.01"
            name="amount"
            value={formState.amount}
            onChange={handleChange}
            className="control"
            placeholder="Amount"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="inline-flex items-center gap-1.5 font-medium text-muted">
            <Layers3 size={14} />
            Category
          </span>
          <select
            name="category"
            value={formState.category}
            onChange={handleChange}
            className="control"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="inline-flex items-center gap-1.5 font-medium text-muted">
            <ListFilter size={14} />
            Type
          </span>
          <select
            name="type"
            value={formState.type}
            onChange={handleChange}
            className="control"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm md:col-span-2 xl:col-span-1">
          <span className="inline-flex items-center gap-1.5 font-medium text-muted">
            <MessageSquareText size={14} />
            Description
          </span>
          <input
            type="text"
            name="description"
            value={formState.description}
            onChange={handleChange}
            className="control"
            placeholder="Optional note"
          />
        </label>
      </div>

      {error && <p className="mt-2 text-sm text-rose-500">{error}</p>}

      <div className="mt-5 flex flex-wrap gap-2">
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Update Transaction' : 'Add Transaction'}
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="btn btn-soft"
          >
            Cancel Edit
          </button>
        )}
      </div>
    </form>
  )
}
