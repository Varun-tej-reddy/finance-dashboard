import { formatShortDate } from './formatters'

const sortByDateAsc = (items) =>
  [...items].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

const getMonthKey = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${year}-${month}`
}

const toMonthLabel = (date) =>
  date.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })

const getReferenceMonth = (transactions) => {
  if (transactions.length === 0) {
    return new Date()
  }

  // Use data-driven reference month so insights stay meaningful with mock/historical data.
  const latest = transactions.reduce((max, tx) => {
    const txTime = new Date(tx.date).getTime()
    return txTime > max ? txTime : max
  }, 0)

  return new Date(latest)
}

export const getSummary = (transactions) => {
  const totals = transactions.reduce(
    (acc, tx) => {
      if (tx.type === 'income') {
        acc.income += tx.amount
      } else {
        acc.expenses += tx.amount
      }

      return acc
    },
    { income: 0, expenses: 0 },
  )

  return {
    income: totals.income,
    expenses: totals.expenses,
    balance: totals.income - totals.expenses,
  }
}

export const getBalanceTrendData = (transactions) => {
  const groupedByDate = sortByDateAsc(transactions).reduce((acc, tx) => {
    const delta = tx.type === 'income' ? tx.amount : -tx.amount
    acc[tx.date] = (acc[tx.date] || 0) + delta
    return acc
  }, {})

  let runningBalance = 0

  return Object.entries(groupedByDate).map(([date, value]) => {
    runningBalance += value
    return {
      date: formatShortDate(date),
      balance: runningBalance,
    }
  })
}

export const getSpendingByCategory = (transactions) => {
  const result = transactions
    .filter((tx) => tx.type === 'expense')
    .reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount
      return acc
    }, {})

  return Object.entries(result).map(([name, value]) => ({ name, value }))
}

export const getInsights = (transactions) => {
  if (transactions.length === 0) {
    return {
      highestSpendingCategory: 'N/A',
      highestSpendingValue: 0,
      highestCategoryShare: 0,
      currentMonthExpenses: 0,
      lastMonthExpenses: 0,
      currentMonthIncome: 0,
      lastMonthIncome: 0,
      monthDelta: 0,
      monthChangePercentage: 0,
      savingsRate: 0,
      averageDailyExpense: 0,
      currentMonthLabel: toMonthLabel(new Date()),
      previousMonthLabel: toMonthLabel(new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1)),
    }
  }

  const referenceDate = getReferenceMonth(transactions)
  const previousDate = new Date(referenceDate.getFullYear(), referenceDate.getMonth() - 1, 1)
  const currentMonthKey = getMonthKey(referenceDate)
  const previousMonthKey = getMonthKey(previousDate)

  const monthlyTotals = transactions.reduce(
    (acc, tx) => {
      const key = getMonthKey(new Date(tx.date))
      if (!acc[key]) {
        acc[key] = { income: 0, expenses: 0, categoryExpenses: {} }
      }

      // Keep income and expenses together to support richer cross-metric insights.
      if (tx.type === 'income') {
        acc[key].income += tx.amount
      } else {
        acc[key].expenses += tx.amount
        acc[key].categoryExpenses[tx.category] =
          (acc[key].categoryExpenses[tx.category] || 0) + tx.amount
      }

      return acc
    },
    {},
  )

  const currentMonthData = monthlyTotals[currentMonthKey] || {
    income: 0,
    expenses: 0,
    categoryExpenses: {},
  }
  const previousMonthData = monthlyTotals[previousMonthKey] || {
    income: 0,
    expenses: 0,
    categoryExpenses: {},
  }

  const expenseByCategory = transactions
    .filter(
      (tx) => tx.type === 'expense' && getMonthKey(new Date(tx.date)) === currentMonthKey,
    )
    .reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount
      return acc
    }, {})

  let highestCategory = 'N/A'
  let highestValue = 0

  Object.entries(expenseByCategory).forEach(([category, value]) => {
    if (value > highestValue) {
      highestValue = value
      highestCategory = category
    }
  })

  const delta = currentMonthData.expenses - previousMonthData.expenses
  const changePercentage =
    previousMonthData.expenses === 0
      ? currentMonthData.expenses > 0
        ? 100
        : 0
      : (delta / previousMonthData.expenses) * 100

  const monthDays = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth() + 1,
    0,
  ).getDate()
  const averageDailyExpense =
    monthDays > 0 ? currentMonthData.expenses / monthDays : currentMonthData.expenses

  // Savings rate = retained share of current-month income after expenses.
  const savingsRate =
    currentMonthData.income > 0
      ? ((currentMonthData.income - currentMonthData.expenses) /
          currentMonthData.income) *
        100
      : 0

  const highestCategoryShare =
    currentMonthData.expenses > 0
      ? (highestValue / currentMonthData.expenses) * 100
      : 0

  return {
    highestSpendingCategory: highestCategory,
    highestSpendingValue: highestValue,
    highestCategoryShare,
    currentMonthExpenses: currentMonthData.expenses,
    lastMonthExpenses: previousMonthData.expenses,
    currentMonthIncome: currentMonthData.income,
    lastMonthIncome: previousMonthData.income,
    monthDelta: delta,
    monthChangePercentage: changePercentage,
    savingsRate,
    averageDailyExpense,
    currentMonthLabel: toMonthLabel(referenceDate),
    previousMonthLabel: toMonthLabel(previousDate),
  }
}
