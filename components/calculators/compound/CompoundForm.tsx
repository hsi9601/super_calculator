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
import type { CompoundParams } from '@/lib/calculations/compound'

export default function CompoundForm() {
  const { compoundParams, setCompoundParams } = useCalculatorStore()

  function handleNumberChange(
    key: keyof CompoundParams,
    value: string
  ) {
    const num = parseFloat(value)
    if (!isNaN(num) && num >= 0) {
      setCompoundParams({ [key]: num })
    } else if (value === '' || value === '0') {
      setCompoundParams({ [key]: 0 })
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>계산 조건 입력</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* 원금 */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="principal">원금 (원)</Label>
            <Input
              id="principal"
              type="number"
              min={0}
              step={10000}
              value={compoundParams.principal}
              onChange={(e) => handleNumberChange('principal', e.target.value)}
              placeholder="10000000"
            />
          </div>

          {/* 월 적립액 */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="additionalMonthly">월 적립액 (원)</Label>
            <Input
              id="additionalMonthly"
              type="number"
              min={0}
              step={10000}
              value={compoundParams.additionalMonthly}
              onChange={(e) => handleNumberChange('additionalMonthly', e.target.value)}
              placeholder="0"
            />
          </div>

          {/* 연이율 */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="annualRate">연이율 (%)</Label>
            <Input
              id="annualRate"
              type="number"
              min={0}
              max={100}
              step={0.01}
              value={compoundParams.annualRate}
              onChange={(e) => handleNumberChange('annualRate', e.target.value)}
              placeholder="3.5"
            />
          </div>

          {/* 복리 주기 */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="compoundFrequency">복리 주기</Label>
            <Select
              value={compoundParams.compoundFrequency}
              onValueChange={(value) =>
                setCompoundParams({
                  compoundFrequency: value as CompoundParams['compoundFrequency'],
                })
              }
            >
              <SelectTrigger id="compoundFrequency" className="w-full">
                <SelectValue placeholder="복리 주기 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">일복리</SelectItem>
                <SelectItem value="monthly">월복리</SelectItem>
                <SelectItem value="yearly">연복리</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* 기간: 년/월/일 */}
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <Label>기간</Label>
            <div className="flex gap-2">
              <div className="flex flex-col gap-1 flex-1">
                <Input
                  id="years"
                  type="number"
                  min={0}
                  step={1}
                  value={compoundParams.years}
                  onChange={(e) => handleNumberChange('years', e.target.value)}
                  placeholder="0"
                />
                <span className="text-xs text-muted-foreground text-center">년</span>
              </div>
              <div className="flex flex-col gap-1 flex-1">
                <Input
                  id="months"
                  type="number"
                  min={0}
                  max={11}
                  step={1}
                  value={compoundParams.months}
                  onChange={(e) => handleNumberChange('months', e.target.value)}
                  placeholder="0"
                />
                <span className="text-xs text-muted-foreground text-center">월</span>
              </div>
              <div className="flex flex-col gap-1 flex-1">
                <Input
                  id="days"
                  type="number"
                  min={0}
                  max={30}
                  step={1}
                  value={compoundParams.days}
                  onChange={(e) => handleNumberChange('days', e.target.value)}
                  placeholder="0"
                />
                <span className="text-xs text-muted-foreground text-center">일</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
