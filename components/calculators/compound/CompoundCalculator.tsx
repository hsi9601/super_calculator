"use client"

import { useMemo } from 'react'
import { useCalculatorStore } from '@/lib/store/calculatorStore'
import { calcCompound } from '@/lib/calculations/compound'
import CompoundForm from './CompoundForm'
import CompoundResult from './CompoundResult'
import CompoundChart from './CompoundChart'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function CompoundCalculator() {
  const { compoundParams } = useCalculatorStore()

  const result = useMemo(() => {
    return calcCompound(compoundParams)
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
