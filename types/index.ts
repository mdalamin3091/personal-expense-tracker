export type Category =
  | 'food'
  | 'transport'
  | 'entertainment'
  | 'utilities'
  | 'health'
  | 'shopping'
  | 'other'

export type Status = 'pending' | 'paid'

export interface Expense {
  id: string
  title: string
  amount: number
  category: Category
  status: Status
  dueDate?: string
  notes?: string
  createdAt: string
}

export interface ExpenseFilters {
  category: Category | 'all'
  status: Status | 'all'
  search: string
}

export interface ExpenseSummary {
  total: number
  paid: number
  pending: number
  count: number
}
