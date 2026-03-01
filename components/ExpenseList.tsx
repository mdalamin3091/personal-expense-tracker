'use client'

import type { Expense } from '@/types'
import ExpenseItem from './ExpenseItem'

interface ExpenseListProps {
  expenses: Expense[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

// IMPROVEMENT: show pending expenses first so unpaid items are always at the top
function sortExpenses(expenses: Expense[]): Expense[] {
  return [...expenses].sort((a, b) => {
    if (a.status === b.status) return 0
    return a.status === 'pending' ? -1 : 1
  })
}

export default function ExpenseList({ expenses, onToggle, onDelete }: ExpenseListProps) {
  const sorted = sortExpenses(expenses)

  if (expenses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 bg-white py-16 text-center">
        <div className="text-4xl">💸</div>
        <p className="mt-3 text-sm font-medium text-gray-500">No expenses found</p>
        <p className="mt-1 text-xs text-gray-400">Add an expense or adjust your filters</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {sorted.map((expense) => (
        <ExpenseItem
          key={expense.id}
          expense={expense}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
