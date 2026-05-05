import TaxCalculator from '@/components/calculators/tax/TaxCalculator'

export default function TaxPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">세금 계산기</h1>
      <TaxCalculator />
    </div>
  )
}
