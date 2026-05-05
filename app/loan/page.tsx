import LoanCalculator from '@/components/calculators/loan/LoanCalculator'

export default function LoanPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">대출 계산기</h1>
      <LoanCalculator />
    </div>
  )
}
