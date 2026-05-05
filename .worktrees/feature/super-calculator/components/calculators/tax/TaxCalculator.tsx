"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import SalaryForm from './SalaryForm'
import VatForm from './VatForm'
import FreelanceForm from './FreelanceForm'

export default function TaxCalculator() {
  return (
    <Tabs defaultValue="salary">
      <TabsList>
        <TabsTrigger value="salary">연봉 실수령액</TabsTrigger>
        <TabsTrigger value="vat">부가세</TabsTrigger>
        <TabsTrigger value="freelance">프리랜서 3.3%</TabsTrigger>
      </TabsList>
      <TabsContent value="salary">
        <SalaryForm />
      </TabsContent>
      <TabsContent value="vat">
        <VatForm />
      </TabsContent>
      <TabsContent value="freelance">
        <FreelanceForm />
      </TabsContent>
    </Tabs>
  )
}
