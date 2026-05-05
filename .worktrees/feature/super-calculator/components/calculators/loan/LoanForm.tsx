"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useCalculatorStore } from '@/lib/store/calculatorStore'
import type { LoanParams } from '@/lib/calculations/loan'

export default function LoanForm() {
  const { loanParams, setLoanParams } = useCalculatorStore()

  function handleNumberChange(key: keyof LoanParams, value: string) {
    const num = parseFloat(value)
    if (!isNaN(num) && num >= 0) {
      setLoanParams({ [key]: num })
    } else if (value === '' || value === '0') {
      setLoanParams({ [key]: 0 })
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>대출 조건 입력</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* 대출 원금 */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="loan-principal">대출 원금 (원)</Label>
            <Input
              id="loan-principal"
              type="number"
              min={0}
              step={10000000}
              value={loanParams.principal}
              onChange={(e) => handleNumberChange('principal', e.target.value)}
              placeholder="300000000"
            />
          </div>

          {/* 연이율 */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="loan-annual-rate">연이율 (%)</Label>
            <Input
              id="loan-annual-rate"
              type="number"
              min={0}
              max={100}
              step={0.01}
              value={loanParams.annualRate}
              onChange={(e) => handleNumberChange('annualRate', e.target.value)}
              placeholder="4.0"
            />
          </div>

          {/* 대출 기간 */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="loan-term-months">대출 기간 (개월)</Label>
            <Input
              id="loan-term-months"
              type="number"
              min={1}
              max={600}
              step={1}
              value={loanParams.termMonths}
              onChange={(e) => handleNumberChange('termMonths', e.target.value)}
              placeholder="360"
            />
            <span className="text-xs text-muted-foreground">
              {loanParams.termMonths > 0
                ? `= ${Math.floor(loanParams.termMonths / 12)}년 ${loanParams.termMonths % 12 > 0 ? `${loanParams.termMonths % 12}개월` : ''}`.trim()
                : ''}
            </span>
          </div>

          {/* 상환 방식 */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="loan-repayment-type">상환 방식</Label>
            <Select
              value={loanParams.repaymentType}
              onValueChange={(value) =>
                setLoanParams({ repaymentType: value as LoanParams['repaymentType'] })
              }
            >
              <SelectTrigger id="loan-repayment-type" className="w-full">
                <SelectValue placeholder="상환 방식 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="equal-payment">원리금균등상환</SelectItem>
                <SelectItem value="equal-principal">원금균등상환</SelectItem>
                <SelectItem value="bullet">만기일시상환</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
