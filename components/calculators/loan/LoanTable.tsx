"use client"

import { useState } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatKRW, monoClass } from '@/lib/utils/format'
import { cn } from '@/lib/utils'
import type { MonthlyPayment } from '@/lib/calculations/loan'

interface LoanTableProps {
  schedule: MonthlyPayment[]
}

const INITIAL_ROWS = 12

export default function LoanTable({ schedule }: LoanTableProps) {
  const [expanded, setExpanded] = useState(false)

  const displayedRows = expanded ? schedule : schedule.slice(0, INITIAL_ROWS)

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-x-auto rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-right">회차</TableHead>
              <TableHead className="text-right">월 납부액</TableHead>
              <TableHead className="text-right">원금</TableHead>
              <TableHead className="text-right">이자</TableHead>
              <TableHead className="text-right">잔여 원금</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayedRows.map((row) => (
              <TableRow key={row.month}>
                <TableCell className={cn(monoClass, 'text-right text-muted-foreground')}>
                  {row.month}
                </TableCell>
                <TableCell className={cn(monoClass, 'text-right font-medium')}>
                  {formatKRW(row.payment)}
                </TableCell>
                <TableCell className={cn(monoClass, 'text-right text-indigo-600')}>
                  {formatKRW(row.principal)}
                </TableCell>
                <TableCell className={cn(monoClass, 'text-right text-red-400')}>
                  {formatKRW(row.interest)}
                </TableCell>
                <TableCell className={cn(monoClass, 'text-right text-slate-600')}>
                  {formatKRW(row.remainingBalance)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {schedule.length > INITIAL_ROWS && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="self-center text-sm text-indigo-600 hover:text-indigo-800 underline underline-offset-2 transition-colors"
        >
          {expanded
            ? '접기'
            : `더 보기 (총 ${schedule.length}회차)`}
        </button>
      )}
    </div>
  )
}
