"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { formatKRW } from '@/lib/utils/format'
import type { LoanResult } from '@/lib/calculations/loan'

interface LoanChartProps {
  comparisonResults: {
    equalPayment: LoanResult
    equalPrincipal: LoanResult
    bullet: LoanResult
  }
  repaymentType: string
}

function formatYAxis(value: number): string {
  if (value >= 100_000_000) {
    return `${(value / 100_000_000).toFixed(0)}억`
  }
  if (value >= 10_000) {
    return `${(value / 10_000).toFixed(0)}만`
  }
  return `${value}`
}

interface TooltipPayloadItem {
  name: string
  value: number
  color: string
}

interface CustomTooltipProps {
  active?: boolean
  payload?: TooltipPayloadItem[]
  label?: string
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null

  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-md p-3 text-sm">
      <p className="font-medium text-slate-700 mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="font-mono tabular-nums" style={{ color: entry.color }}>
          총 이자: {formatKRW(entry.value)}
        </p>
      ))}
    </div>
  )
}

const BAR_COLORS = {
  'equal-payment': '#6366f1',
  'equal-principal': '#4f46e5',
  'bullet': '#818cf8',
}

const BAR_ACTIVE_COLORS = {
  'equal-payment': '#4338ca',
  'equal-principal': '#3730a3',
  'bullet': '#6366f1',
}

export default function LoanChart({ comparisonResults, repaymentType }: LoanChartProps) {
  const { equalPayment, equalPrincipal, bullet } = comparisonResults

  const data = [
    { name: '원리금균등', key: 'equal-payment', totalInterest: equalPayment.totalInterest },
    { name: '원금균등', key: 'equal-principal', totalInterest: equalPrincipal.totalInterest },
    { name: '만기일시', key: 'bullet', totalInterest: bullet.totalInterest },
  ]

  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={data}
          margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12, fill: '#64748b' }}
          />
          <YAxis
            tickFormatter={formatYAxis}
            tick={{ fontSize: 12, fill: '#64748b' }}
            width={60}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="totalInterest" name="총 이자" radius={[4, 4, 0, 0]}>
            {data.map((entry) => (
              <Cell
                key={entry.key}
                fill={
                  entry.key === repaymentType
                    ? BAR_ACTIVE_COLORS[entry.key as keyof typeof BAR_ACTIVE_COLORS]
                    : BAR_COLORS[entry.key as keyof typeof BAR_COLORS]
                }
                fillOpacity={entry.key === repaymentType ? 1 : 0.6}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
