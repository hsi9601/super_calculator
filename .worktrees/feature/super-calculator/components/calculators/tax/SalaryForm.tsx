"use client"

import { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { calcSalary } from '@/lib/calculations/tax'
import { formatKRW, monoClass } from '@/lib/utils/format'
import { cn } from '@/lib/utils'

export default function SalaryForm() {
  const [annualSalary, setAnnualSalary] = useState<string>('40000000')

  const result = useMemo(() => {
    const num = parseFloat(annualSalary)
    if (isNaN(num) || num <= 0) return null
    return calcSalary(num)
  }, [annualSalary])

  const deductionRows = result
    ? [
        { label: '국민연금', value: result.nationalPension },
        { label: '건강보험', value: result.healthInsurance },
        { label: '장기요양보험', value: result.longTermCare },
        { label: '고용보험', value: result.employmentInsurance },
        { label: '근로소득세', value: result.incomeTax },
        { label: '지방소득세', value: result.localIncomeTax },
      ]
    : []

  return (
    <div className="flex flex-col gap-6 mt-4">
      {/* 입력 */}
      <Card>
        <CardHeader>
          <CardTitle>연봉 입력</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-1.5 max-w-sm">
            <Label htmlFor="annual-salary">연봉 (원)</Label>
            <Input
              id="annual-salary"
              type="number"
              min={0}
              step={1000000}
              value={annualSalary}
              onChange={(e) => setAnnualSalary(e.target.value)}
              placeholder="40000000"
            />
            {result && (
              <span className={cn('text-xs text-muted-foreground', monoClass)}>
                = {formatKRW(result.annualGross)}
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* 결과 */}
      {result && (
        <>
          {/* 월 실수령액 강조 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="border-indigo-200 bg-indigo-50">
              <CardHeader>
                <CardTitle className="text-sm text-indigo-600">월 실수령액</CardTitle>
              </CardHeader>
              <CardContent>
                <p className={cn(monoClass, 'text-3xl font-bold text-indigo-700')}>
                  {formatKRW(result.monthlyNet)}
                </p>
                <p className={cn(monoClass, 'text-sm text-indigo-500 mt-1')}>
                  월 세전: {formatKRW(result.monthlyGross)}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">연 실수령액</CardTitle>
              </CardHeader>
              <CardContent>
                <p className={cn(monoClass, 'text-2xl font-bold text-slate-900')}>
                  {formatKRW(result.annualNet)}
                </p>
                <p className={cn(monoClass, 'text-sm text-muted-foreground mt-1')}>
                  연봉 대비 {((result.annualNet / result.annualGross) * 100).toFixed(1)}%
                </p>
              </CardContent>
            </Card>
          </div>

          {/* 공제 내역 테이블 */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">월 공제 내역</CardTitle>
            </CardHeader>
            <CardContent>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left py-2 text-muted-foreground font-medium">항목</th>
                    <th className="text-right py-2 text-muted-foreground font-medium">월 금액</th>
                  </tr>
                </thead>
                <tbody>
                  {deductionRows.map((row) => (
                    <tr key={row.label} className="border-b border-slate-50">
                      <td className="py-2 text-slate-700">{row.label}</td>
                      <td className={cn('py-2 text-right text-slate-700', monoClass)}>
                        {formatKRW(row.value)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50">
                    <td className="py-2 px-1 font-semibold text-slate-900">합계</td>
                    <td className={cn('py-2 px-1 text-right font-semibold text-slate-900', monoClass)}>
                      {formatKRW(result.totalDeduction)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </CardContent>
          </Card>

          {/* 안내문 */}
          <p className="text-xs text-muted-foreground">
            * 이 계산은 추정치입니다. 세액공제(근로소득세액공제, 자녀공제 등)가 반영되지 않아 실제 세액과 다를 수 있습니다.
          </p>
        </>
      )}
    </div>
  )
}
