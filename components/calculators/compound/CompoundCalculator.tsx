"use client"

import { useEffect, useMemo } from 'react'
import { useCalculatorStore } from '@/lib/store/calculatorStore'
import { useHistoryStore } from '@/lib/store/historyStore'
import { calcCompound } from '@/lib/calculations/compound'
import { formatKRW } from '@/lib/utils/format'
import CompoundForm from './CompoundForm'
import CompoundResult from './CompoundResult'
import CompoundChart from './CompoundChart'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function CompoundCalculator() {
  const { compoundParams } = useCalculatorStore()
  const addEntry = useHistoryStore((s) => s.addEntry)

  const result = useMemo(() => {
    return calcCompound(compoundParams)
  }, [compoundParams])

  useEffect(() => {
    addEntry({
      type: 'compound',
      label: `복리 ${formatKRW(compoundParams.principal)} · ${compoundParams.annualRate}%`,
      params: compoundParams as unknown as Record<string, unknown>,
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [compoundParams])

  return (
    <div className="flex flex-col gap-6">
      <CompoundForm />
      <CompoundResult result={result} />
      {result.yearlyData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>잔액 추이</CardTitle>
          </CardHeader>
          <CardContent>
            <CompoundChart yearlyData={result.yearlyData} />
          </CardContent>
        </Card>
      )}
    </div>
  )
}
