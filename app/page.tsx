'use client'

import { useState } from 'react'
import { useExpenses } from '@/hooks/useExpenses'
import Summary from '@/components/Summary'
import FilterBar from '@/components/FilterBar'
import ExpenseList from '@/components/ExpenseList'
import ExpenseForm from '@/components/ExpenseForm'

export default function Home() {
  const { expenses, filters, setFilters, summary, addExpense, deleteExpense, toggleStatus } =
    useExpenses()
  const [showForm, setShowForm] = useState(false)

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900">💸 Expense Tracker</h1>
            <p className="text-xs text-gray-500">Manage your expenses &amp; payments</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 active:scale-95 transition-transform"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add Expense
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">
        {/* Summary cards */}
        <Summary summary={summary} />

        {/* Filters */}
        <FilterBar filters={filters} onChange={setFilters} />

        {/* Expense list */}
        <ExpenseList
          expenses={expenses}
          onToggle={toggleStatus}
          onDelete={deleteExpense}
        />
      </div>

      {/* Add expense modal */}
      {showForm && (
        <ExpenseForm
          onAdd={addExpense}
          onClose={() => setShowForm(false)}
        />
      )}
    </main>
  )
}
