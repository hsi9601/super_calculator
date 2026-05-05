"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatKRW, monoClass } from '@/lib/utils/format'
import { cn } from '@/lib/utils'
import type { LoanResult } from '@/lib/calculations/loan'

interface LoanResultProps {
  result: LoanResult
  comparisonResults: {
    equalPayment: LoanResult
    equalPrincipal: LoanResult
    bullet: LoanResult
  }
  repaymentType: string
}

const repaymentLabels: Record<string, string> = {
  'equal-payment': '원리금균등',
  'equal-principal': '원금균등',
  'bullet': '만기일시상환',
}

export default function LoanResult({ result, comparisonResults, repaymentType }: LoanResultProps) {
  const { monthlyPayment, totalPayment, totalInterest } = result
  const { equalPayment, equalPrincipal, bullet } = comparisonResults

  const minInterest = Math.min(
    equalPayment.totalInterest,
    equalPrincipal.totalInterest,
    bullet.totalInterest,
  )

  function savingsLabel(interest: number): string | null {
    const diff = interest - minInterest
    if (diff <= 0) return null
    return `+${formatKRW(diff)}`
  }

  return (
    <div className="flex flex-col gap-4">
      {/* 주요 결과 3개 카드 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">
              {repaymentType === 'equal-payment' ? '월 납부액' : '첫 회 납부액'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className={cn(monoClass, 'text-2xl font-bold text-slate-900')}>
              {formatKRW(monthlyPayment)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">총 납부액</CardTitle>
          </CardHeader>
          <CardContent>
            <p className={cn(monoClass, 'text-2xl font-bold text-slate-900')}>
              {formatKRW(totalPayment)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">총 이자</CardTitle>
          </CardHeader>
          <CardContent>
            <p className={cn(monoClass, 'text-2xl font-bold text-red-500')}>
              {formatKRW(totalInterest)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 3가지 방식 총이자 비교 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">상환 방식별 총 이자 비교</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-2 text-sm">
            {[
              { key: 'equal-payment', interest: equalPayment.totalInterest },
              { key: 'equal-principal', interest: equalPrincipal.totalInterest },
              { key: 'bullet', interest: bullet.totalInterest },
            ].map(({ key, interest }) => {
              const savings = savingsLabel(interest)
              const isCurrent = key === repaymentType
              return (
                <div
                  key={key}
                  className={cn(
                    'flex items-center justify-between rounded-md px-3 py-2',
                    isCurrent ? 'bg-indigo-50 border border-indigo-200' : 'bg-muted/40',
                  )}
                >
                  <span className={cn('font-medium', isCurrent && 'text-indigo-700')}>
                    {repaymentLabels[key]}
                    {isCurrent && (
                      <span className="ml-1 text-xs text-indigo-500">(선택됨)</span>
                    )}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={cn(monoClass, isCurrent ? 'text-indigo-700 font-semibold' : 'text-slate-700')}>
                      {formatKRW(interest)}
                    </span>
                    {savings && (
                      <span className={cn(monoClass, 'text-xs text-red-400')}>
                        {savings}
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
