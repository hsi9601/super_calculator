"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatKRW, monoClass } from '@/lib/utils/format'
import type { CompoundResult } from '@/lib/calculations/compound'
import { cn } from '@/lib/utils'

interface CompoundResultProps {
  result: CompoundResult
}

export default function CompoundResult({ result }: CompoundResultProps) {
  const { finalAmount, totalInterest, totalDeposit } = result

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* 최종 금액 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">최종 금액</CardTitle>
        </CardHeader>
        <CardContent>
          <p className={cn(monoClass, 'text-2xl font-bold text-slate-900')}>
            {formatKRW(finalAmount)}
          </p>
        </CardContent>
      </Card>

      {/* 총 이자 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">총 이자</CardTitle>
        </CardHeader>
        <CardContent>
          <p className={cn(monoClass, 'text-2xl font-bold text-indigo-600')}>
            +{formatKRW(totalInterest)}
          </p>
        </CardContent>
      </Card>

      {/* 총 납입액 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">총 납입액</CardTitle>
        </CardHeader>
        <CardContent>
          <p className={cn(monoClass, 'text-2xl font-bold text-slate-900')}>
            {formatKRW(totalDeposit)}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
