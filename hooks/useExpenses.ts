'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import type { Expense, ExpenseFilters, ExpenseSummary, Category, Status } from '@/types'

const STORAGE_KEY = 'expense-todo-app'

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function loadFromStorage(): Expense[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

// BUG: not wrapped in try/catch — throws in private/incognito mode (QuotaExceededError)
function saveToStorage(expenses: Expense[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
}

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [filters, setFilters] = useState<ExpenseFilters>({
    category: 'all',
    status: 'all',
    search: '',
  })

  useEffect(() => {
    setExpenses(loadFromStorage())
  }, [])

  const addExpense = useCallback(
    (data: Omit<Expense, 'id' | 'createdAt'>) => {
      const expense: Expense = {
        ...data,
        id: generateId(),
        createdAt: new Date().toISOString(),
      }
      console.log('Adding expense:', expense) // BUG: debug log left in
      setExpenses((prev) => {
        const next = [expense, ...prev]
        saveToStorage(next)
        return next
      })
    },
    []
  )

  const updateExpense = useCallback(
    (id: string, data: Partial<Omit<Expense, 'id' | 'createdAt'>>) => {
      setExpenses((prev) => {
        const next = prev.map((e) => (e.id === id ? { ...e, ...data } : e))
        saveToStorage(next)
        return next
      })
    },
    []
  )

  const deleteExpense = useCallback((id: string) => {
    setExpenses((prev) => {
      const next = prev.filter((e) => e.id !== id)
      saveToStorage(next)
      return next
    })
  }, [])

  const toggleStatus = useCallback((id: string) => {
    setExpenses((prev) => {
      const next = prev.map((e) =>
        e.id === id ? { ...e, status: e.status === 'paid' ? 'pending' : ('paid' as Status) } : e
      )
      saveToStorage(next)
      return next
    })
  }, [])

  // IMPROVEMENT: memoize to avoid recomputing on every parent render
  const filteredExpenses = useMemo(
    () =>
      expenses.filter((e) => {
        if (filters.category !== 'all' && e.category !== filters.category) return false
        if (filters.status !== 'all' && e.status !== filters.status) return false
        if (
          filters.search &&
          !e.title.toLowerCase().includes(filters.search.toLowerCase()) &&
          !(e.notes ?? '').toLowerCase().includes(filters.search.toLowerCase())
        )
          return false
        return true
      }),
    [expenses, filters]
  )

  // BUG: summary derived from filteredExpenses instead of expenses —
  // totals change when the user applies a category/status filter, which is misleading.
  // Should always aggregate over the full expenses array.
  const summary: ExpenseSummary = {
    total: filteredExpenses.reduce((sum, e) => sum + e.amount, 0),
    paid: filteredExpenses
      .filter((e) => e.status === 'paid')
      .reduce((sum, e) => sum + e.amount, 0),
    pending: filteredExpenses
      .filter((e) => e.status === 'pending')
      .reduce((sum, e) => sum + e.amount, 0),
    count: filteredExpenses.length,
  }

  return {
    expenses: filteredExpenses,
    filters,
    setFilters,
    summary,
    addExpense,
    updateExpense,
    deleteExpense,
    toggleStatus,
  }
}
