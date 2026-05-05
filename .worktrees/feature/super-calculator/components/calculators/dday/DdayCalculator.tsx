'use client'

import DdayForm from './DdayForm'
import DdayList from './DdayList'

export default function DdayCalculator() {
  return (
    <div className="flex flex-col gap-6">
      <DdayForm />
      <DdayList />
    </div>
  )
}
