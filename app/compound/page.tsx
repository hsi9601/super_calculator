import CompoundCalculator from '@/components/calculators/compound/CompoundCalculator'

export default function CompoundPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">복리 계산기</h1>
      <CompoundCalculator />
    </div>
  )
}
