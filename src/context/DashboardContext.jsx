/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { useLocalStorageState } from '../hooks/useLocalStorageState'
import { mockTransactions } from '../data/mockTransactions'
import {
  getBalanceTrendData,
  getInsights,
  getSpendingByCategory,
  getSummary,
} from '../utils/calculations'

const TRANSACTIONS_STORAGE_KEY = 'finance-dashboard-transactions'
const ROLE_STORAGE_KEY = 'finance-dashboard-role'
const THEME_STORAGE_KEY = 'finance-dashboard-theme'

const DashboardContext = createContext(null)

const initialFilters = {
  search: '',
  type: 'all',
  sortOrder: 'desc',
}

const getInitialTransactions = () => mockTransactions
const isRole = (value) => value === 'admin' || value === 'viewer'
const isTheme = (value) => value === 'dark' || value === 'light'

const createId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }

  return String(Date.now())
}

const getTransactionSearchText = (transaction) => {
  const txDate = new Date(transaction.date)
  const monthLong = txDate.toLocaleString('en-US', { month: 'long' }).toLowerCase()
  const monthShort = txDate.toLocaleString('en-US', { month: 'short' }).toLowerCase()
  const formattedDate = txDate
    .toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
    .toLowerCase()

  return [
    transaction.category,
    transaction.description,
    transaction.date,
    monthLong,
    monthShort,
    formattedDate,
  ]
    .join(' ')
    .toLowerCase()
}

export const DashboardProvider = ({ children }) => {
  // Transactions are loaded from localStorage at startup and persisted on every mutation.
  const [storedTransactions, setStoredTransactions] = useLocalStorageState(
    TRANSACTIONS_STORAGE_KEY,
    getInitialTransactions,
    { validate: (value) => Array.isArray(value) },
  )
  const [filters, setFilters] = useState(initialFilters)
  const [storedRole, setStoredRole] = useLocalStorageState(ROLE_STORAGE_KEY, 'viewer', {
    validate: isRole,
  })
  const [storedTheme, setStoredTheme] = useLocalStorageState(THEME_STORAGE_KEY, 'light', {
    validate: isTheme,
  })
  const [loading, setLoading] = useState(true)

  const transactions = useMemo(
    () => (Array.isArray(storedTransactions) ? storedTransactions : mockTransactions),
    [storedTransactions],
  )
  const role = storedRole === 'admin' ? 'admin' : 'viewer'
  const theme = storedTheme === 'dark' ? 'dark' : 'light'
  const deferredSearch = useDeferredValue(filters.search)

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 350)
    return () => clearTimeout(timeout)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const setSearch = useCallback((value) => {
    setFilters((prev) => ({ ...prev, search: value }))
  }, [])

  const setTypeFilter = useCallback((value) => {
    setFilters((prev) => ({ ...prev, type: value }))
  }, [])

  const toggleSortOrder = useCallback(() => {
    setFilters((prev) => ({
      ...prev,
      sortOrder: prev.sortOrder === 'desc' ? 'asc' : 'desc',
    }))
  }, [])

  const addTransaction = useCallback((payload) => {
    setStoredTransactions((prev) => [
      { ...payload, amount: Number(payload.amount), id: createId() },
      ...(Array.isArray(prev) ? prev : []),
    ])
  }, [setStoredTransactions])

  const updateTransaction = useCallback((id, payload) => {
    setStoredTransactions((prev) =>
      (Array.isArray(prev) ? prev : []).map((tx) =>
        tx.id === id ? { ...tx, ...payload, amount: Number(payload.amount) } : tx,
      ),
    )
  }, [setStoredTransactions])

  const deleteTransaction = useCallback((id) => {
    setStoredTransactions((prev) =>
      (Array.isArray(prev) ? prev : []).filter((tx) => tx.id !== id),
    )
  }, [setStoredTransactions])

  const filteredTransactions = useMemo(() => {
    // Defer heavy filtering while user types to keep the UI responsive.
    const query = deferredSearch.trim().toLowerCase()

    const next = transactions.filter((tx) => {
      const typeMatch = filters.type === 'all' || tx.type === filters.type
      const searchMatch = !query || getTransactionSearchText(tx).includes(query)

      return typeMatch && searchMatch
    })

    next.sort((a, b) => {
      if (filters.sortOrder === 'asc') {
        return a.amount - b.amount
      }

      return b.amount - a.amount
    })

    return next
  }, [transactions, filters, deferredSearch])

  const summary = useMemo(() => getSummary(transactions), [transactions])
  const balanceTrendData = useMemo(
    () => getBalanceTrendData(transactions),
    [transactions],
  )
  const spendingByCategoryData = useMemo(
    () => getSpendingByCategory(transactions),
    [transactions],
  )
  const insights = useMemo(() => getInsights(transactions), [transactions])

  const setRole = useCallback(
    (nextRole) => {
      setStoredRole(nextRole === 'admin' ? 'admin' : 'viewer')
    },
    [setStoredRole],
  )

  const toggleTheme = useCallback(() => {
    setStoredTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }, [setStoredTheme])

  const value = useMemo(
    () => ({
      transactions,
      filteredTransactions,
      filters,
      role,
      theme,
      loading,
      summary,
      balanceTrendData,
      spendingByCategoryData,
      insights,
      setRole,
      setSearch,
      setTypeFilter,
      toggleSortOrder,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      toggleTheme,
    }),
    [
      transactions,
      filteredTransactions,
      filters,
      role,
      theme,
      loading,
      summary,
      balanceTrendData,
      spendingByCategoryData,
      insights,
      setRole,
      setSearch,
      setTypeFilter,
      toggleSortOrder,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      toggleTheme,
    ],
  )

  return (
    <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
  )
}

export const useDashboard = () => {
  const context = useContext(DashboardContext)

  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider')
  }

  return context
}
