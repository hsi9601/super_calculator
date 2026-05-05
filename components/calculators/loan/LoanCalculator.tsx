"use client"

import { useEffect, useMemo } from 'react'
import { useCalculatorStore } from '@/lib/store/calculatorStore'
import { useHistoryStore } from '@/lib/store/historyStore'
import { calcLoan, calcLoanComparison } from '@/lib/calculations/loan'
import { formatKRW } from '@/lib/utils/format'
import LoanForm from './LoanForm'
import LoanResult from './LoanResult'
import LoanTable from './LoanTable'
import LoanChart from './LoanChart'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'

export default function LoanCalculator() {
  const { loanParams } = useCalculatorStore()
  const addEntry = useHistoryStore((s) => s.addEntry)

  const result = useMemo(() => calcLoan(loanParams), [loanParams])

  useEffect(() => {
    addEntry({
      type: 'loan',
      label: `대출 ${formatKRW(loanParams.principal)} · ${loanParams.annualRate}%`,
      params: loanParams as unknown as Record<string, unknown>,
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loanParams])

  const comparisonResults = useMemo(
    () =>
      calcLoanComparison({
        principal: loanParams.principal,
        annualRate: loanParams.annualRate,
        termMonths: loanParams.termMonths,
      }),
    [loanParams.principal, loanParams.annualRate, loanParams.termMonths],
  )

  return (
    <div className="flex flex-col gap-6">
      <LoanForm />
      <LoanResult
        result={result}
        comparisonResults={comparisonResults}
        repaymentType={loanParams.repaymentType}
      />

      <Tabs defaultValue="chart">
        <TabsList>
          <TabsTrigger value="chart">요약 차트</TabsTrigger>
          <TabsTrigger value="schedule">회차별 상환표</TabsTrigger>
        </TabsList>

        <TabsContent value="chart">
          <Card>
            <CardHeader>
              <CardTitle>상환 방식별 총 이자 비교</CardTitle>
            </CardHeader>
            <CardContent>
              <LoanChart
                comparisonResults={comparisonResults}
                repaymentType={loanParams.repaymentType}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule">
          <Card>
            <CardHeader>
              <CardTitle>회차별 상환 내역</CardTitle>
            </CardHeader>
            <CardContent>
              <LoanTable schedule={result.schedule} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
