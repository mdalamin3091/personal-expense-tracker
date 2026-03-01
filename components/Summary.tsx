'use client'

import type { ExpenseSummary } from '@/types'

interface SummaryProps {
  summary: ExpenseSummary
}

function fmt(amount: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

export default function Summary({ summary }: SummaryProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <div className="rounded-xl bg-white p-4 shadow-sm border border-gray-100">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Total Items</p>
        <p className="mt-1 text-2xl font-bold text-gray-900">{summary.count}</p>
      </div>

      <div className="rounded-xl bg-white p-4 shadow-sm border border-gray-100">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Total</p>
        <p className="mt-1 text-2xl font-bold text-gray-900">{fmt(summary.total)}</p>
      </div>

      <div className="rounded-xl bg-white p-4 shadow-sm border border-green-100 bg-green-50">
        <p className="text-xs font-medium text-green-600 uppercase tracking-wide">Paid</p>
        <p className="mt-1 text-2xl font-bold text-green-700">{fmt(summary.paid)}</p>
      </div>

      <div className="rounded-xl bg-white p-4 shadow-sm border border-orange-100 bg-orange-50">
        <p className="text-xs font-medium text-orange-600 uppercase tracking-wide">Pending</p>
        <p className="mt-1 text-2xl font-bold text-orange-700">{fmt(summary.pending)}</p>
      </div>
    </div>
  )
}
