import { create } from 'zustand'
import type { CompoundParams } from '@/lib/calculations/compound'

interface CalculatorStore {
  compoundParams: CompoundParams
  setCompoundParams: (params: Partial<CompoundParams>) => void
}

export const useCalculatorStore = create<CalculatorStore>((set) => ({
  compoundParams: {
    principal: 10000000,
    additionalMonthly: 0,
    annualRate: 3.5,
    years: 1,
    months: 0,
    days: 0,
    compoundFrequency: 'daily',
  },
  setCompoundParams: (params) =>
    set((state) => ({ compoundParams: { ...state.compoundParams, ...params } })),
}))
