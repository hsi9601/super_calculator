import DdayCalculator from '@/components/calculators/dday/DdayCalculator'

export default function DdayPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">D-Day 관리</h1>
      <DdayCalculator />
    </div>
  )
}
