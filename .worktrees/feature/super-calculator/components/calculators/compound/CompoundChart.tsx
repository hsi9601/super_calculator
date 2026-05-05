"use client"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { formatKRW } from '@/lib/utils/format'
import type { YearlyData } from '@/lib/calculations/compound'

interface CompoundChartProps {
  yearlyData: YearlyData[]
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
  label?: number
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null

  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-md p-3 text-sm">
      <p className="font-medium text-slate-700 mb-2">
        {typeof label === 'number' ? `${label.toFixed(label % 1 === 0 ? 0 : 2)}년` : label}
      </p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color }} className="font-mono tabular-nums">
          {entry.name}: {formatKRW(entry.value)}
        </p>
      ))}
    </div>
  )
}

export default function CompoundChart({ yearlyData }: CompoundChartProps) {
  if (!yearlyData || yearlyData.length === 0) return null

  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart
          data={yearlyData}
          margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorDeposit" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="year"
            tickFormatter={(v) =>
              typeof v === 'number' ? `${v % 1 === 0 ? v : v.toFixed(1)}년` : v
            }
            tick={{ fontSize: 12, fill: '#64748b' }}
          />
          <YAxis
            tickFormatter={formatYAxis}
            tick={{ fontSize: 12, fill: '#64748b' }}
            width={60}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => (value === 'totalDeposit' ? '납입액' : '최종 잔액')}
          />
          <Area
            type="monotone"
            dataKey="totalDeposit"
            name="totalDeposit"
            stroke="#3b82f6"
            strokeWidth={2}
            fill="url(#colorDeposit)"
          />
          <Area
            type="monotone"
            dataKey="balance"
            name="balance"
            stroke="#6366f1"
            strokeWidth={2}
            fill="url(#colorBalance)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
