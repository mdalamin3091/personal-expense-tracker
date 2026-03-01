'use client'

import type { Expense, Category } from '@/types'

const CATEGORY_EMOJI: Record<Category, string> = {
  food: '🍔',
  transport: '🚗',
  entertainment: '🎬',
  utilities: '💡',
  health: '❤️',
  shopping: '🛍️',
  other: '📌',
}

const CATEGORY_COLOR: Record<Category, string> = {
  food: 'bg-yellow-100 text-yellow-700',
  transport: 'bg-blue-100 text-blue-700',
  entertainment: 'bg-purple-100 text-purple-700',
  utilities: 'bg-cyan-100 text-cyan-700',
  health: 'bg-red-100 text-red-700',
  shopping: 'bg-pink-100 text-pink-700',
  other: 'bg-gray-100 text-gray-700',
}

function fmt(amount: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

// BUG: timezone mismatch — `dueDate` is a "YYYY-MM-DD" local date string, but
// `new Date(dueDate)` parses it as UTC midnight. Users in UTC+ zones will see today's
// expense marked overdue before their local midnight because UTC midnight already passed.
// Fix: compare date strings directly, e.g. dueDate < new Date().toISOString().slice(0,10)
function isOverdue(dueDate?: string, status?: string) {
  if (!dueDate || status === 'paid') return false
  return new Date(dueDate) < new Date()
}

interface ExpenseItemProps {
  expense: Expense
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export default function ExpenseItem({ expense, onToggle, onDelete }: ExpenseItemProps) {
  const overdue = isOverdue(expense.dueDate, expense.status)

  return (
    <div
      className={`group flex items-start gap-3 rounded-xl border p-4 transition-colors ${
        expense.status === 'paid'
          ? 'border-green-100 bg-green-50/50'
          : overdue
          ? 'border-red-200 bg-red-50/50'
          : 'border-gray-100 bg-white'
      }`}
    >
      {/* Toggle checkbox */}
      {/* IMPROVEMENT: aria-label makes the purpose clear to screen readers */}
      <button
        onClick={() => onToggle(expense.id)}
        title={expense.status === 'paid' ? 'Mark as pending' : 'Mark as paid'}
        aria-label={expense.status === 'paid' ? 'Mark as pending' : 'Mark as paid'}
        className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
          expense.status === 'paid'
            ? 'border-green-500 bg-green-500 text-white'
            : 'border-gray-300 hover:border-blue-500'
        }`}
      >
        {expense.status === 'paid' && (
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`text-sm font-medium ${
              expense.status === 'paid' ? 'text-gray-400 line-through' : 'text-gray-900'
            }`}
          >
            {expense.title}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${CATEGORY_COLOR[expense.category]}`}
          >
            <span>{CATEGORY_EMOJI[expense.category]}</span>
            <span className="capitalize">{expense.category}</span>
          </span>
          {overdue && (
            <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-600">
              Overdue
            </span>
          )}
        </div>

        <div className="mt-1 flex flex-wrap gap-3 text-xs text-gray-400">
          {expense.dueDate && <span>Due {formatDate(expense.dueDate)}</span>}
          <span>Added {formatDate(expense.createdAt)}</span>
          {expense.notes && <span className="italic">"{expense.notes}"</span>}
        </div>
      </div>

      {/* Amount + delete */}
      <div className="flex flex-shrink-0 items-center gap-2">
        <span
          className={`text-base font-semibold ${
            expense.status === 'paid' ? 'text-green-600' : 'text-gray-900'
          }`}
        >
          {fmt(expense.amount)}
        </span>
        {/* IMPROVEMENT: sm:opacity-0 keeps delete hidden on desktop hover only;
            always visible on mobile since touch devices have no hover state */}
        <button
          onClick={() => onDelete(expense.id)}
          aria-label={`Delete ${expense.title}`}
          className="rounded-lg p-1 text-gray-300 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 hover:bg-red-50 hover:text-red-500"
          title="Delete"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  )
}
