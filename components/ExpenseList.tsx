'use client'

import type { Expense } from '@/types'
import ExpenseItem from './ExpenseItem'

interface ExpenseListProps {
  expenses: Expense[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export default function ExpenseList({ expenses, onToggle, onDelete }: ExpenseListProps) {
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
      {expenses.map((expense) => (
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
