"use client"

import { useState, useMemo } from 'react'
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
import { calcVat, type VatMode } from '@/lib/calculations/tax'
import { formatKRW, monoClass } from '@/lib/utils/format'
import { cn } from '@/lib/utils'

export default function VatForm() {
  const [mode, setMode] = useState<VatMode>('exclusive')
  const [amount, setAmount] = useState<string>('1000000')

  const result = useMemo(() => {
    const num = parseFloat(amount)
    if (isNaN(num) || num <= 0) return null
    return calcVat(num, mode)
  }, [amount, mode])

  const inputLabel = mode === 'exclusive' ? '공급가액 (부가세 제외, 원)' : '공급대가 (부가세 포함, 원)'
  const inputPlaceholder = mode === 'exclusive' ? '1000000' : '1100000'

  return (
    <div className="flex flex-col gap-6 mt-4">
      {/* 입력 */}
      <Card>
        <CardHeader>
          <CardTitle>부가세 계산 입력</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 max-w-sm">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="vat-mode">계산 방식</Label>
              <Select value={mode} onValueChange={(v) => setMode(v as VatMode)}>
                <SelectTrigger id="vat-mode" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="exclusive">별도 계산 (공급가액 → 부가세 추가)</SelectItem>
                  <SelectItem value="inclusive">포함 역산 (공급대가 → 부가세 분리)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="vat-amount">{inputLabel}</Label>
              <Input
                id="vat-amount"
                type="number"
                min={0}
                step={10000}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder={inputPlaceholder}
              />
              {result && (
                <span className={cn('text-xs text-muted-foreground', monoClass)}>
                  = {mode === 'exclusive'
                    ? formatKRW(result.supplyAmount)
                    : formatKRW(result.totalAmount)}
                </span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 결과 */}
      {result && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-muted-foreground">공급가액</CardTitle>
            </CardHeader>
            <CardContent>
              <p className={cn(monoClass, 'text-2xl font-bold text-slate-900')}>
                {formatKRW(result.supplyAmount)}
              </p>
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-amber-50">
            <CardHeader>
              <CardTitle className="text-sm text-amber-600">부가세 (10%)</CardTitle>
            </CardHeader>
            <CardContent>
              <p className={cn(monoClass, 'text-2xl font-bold text-amber-700')}>
                {formatKRW(result.vatAmount)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-muted-foreground">합계 (공급대가)</CardTitle>
            </CardHeader>
            <CardContent>
              <p className={cn(monoClass, 'text-2xl font-bold text-slate-900')}>
                {formatKRW(result.totalAmount)}
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
