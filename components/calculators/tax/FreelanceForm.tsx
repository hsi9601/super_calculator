"use client"

import { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { calcFreelance } from '@/lib/calculations/tax'
import { formatKRW, monoClass } from '@/lib/utils/format'
import { cn } from '@/lib/utils'

export default function FreelanceForm() {
  const [grossIncome, setGrossIncome] = useState<string>('1000000')

  const result = useMemo(() => {
    const num = parseFloat(grossIncome)
    if (isNaN(num) || num <= 0) return null
    return calcFreelance(num)
  }, [grossIncome])

  return (
    <div className="flex flex-col gap-6 mt-4">
      {/* 입력 */}
      <Card>
        <CardHeader>
          <CardTitle>수입금액 입력</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-1.5 max-w-sm">
            <Label htmlFor="freelance-income">수입금액 (원)</Label>
            <Input
              id="freelance-income"
              type="number"
              min={0}
              step={100000}
              value={grossIncome}
              onChange={(e) => setGrossIncome(e.target.value)}
              placeholder="1000000"
            />
            {result && (
              <span className={cn('text-xs text-muted-foreground', monoClass)}>
                = {formatKRW(result.grossIncome)}
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* 결과 */}
      {result && (
        <>
          {/* 실수령액 강조 */}
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="text-sm text-green-600">실수령액</CardTitle>
            </CardHeader>
            <CardContent>
              <p className={cn(monoClass, 'text-3xl font-bold text-green-700')}>
                {formatKRW(result.netIncome)}
              </p>
              <p className={cn(monoClass, 'text-sm text-green-500 mt-1')}>
                수입금액의 {((result.netIncome / result.grossIncome) * 100).toFixed(1)}%
              </p>
            </CardContent>
          </Card>

          {/* 세금 내역 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">원천징수세액 (3%)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className={cn(monoClass, 'text-xl font-bold text-slate-900')}>
                  {formatKRW(result.withholdingTax)}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">지방소득세 (0.3%)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className={cn(monoClass, 'text-xl font-bold text-slate-900')}>
                  {formatKRW(result.localTax)}
                </p>
              </CardContent>
            </Card>

            <Card className="border-red-100 bg-red-50">
              <CardHeader>
                <CardTitle className="text-sm text-red-500">총 세금 (3.3%)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className={cn(monoClass, 'text-xl font-bold text-red-600')}>
                  {formatKRW(result.totalTax)}
                </p>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}
