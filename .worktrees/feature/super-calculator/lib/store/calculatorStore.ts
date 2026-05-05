import { create } from 'zustand'
import type { CompoundParams } from '@/lib/calculations/compound'
import type { LoanParams } from '@/lib/calculations/loan'

interface CalculatorStore {
  compoundParams: CompoundParams
  setCompoundParams: (params: Partial<CompoundParams>) => void
  loanParams: LoanParams
  setLoanParams: (params: Partial<LoanParams>) => void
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
  loanParams: {
    principal: 300000000,   // 3억
    annualRate: 4.0,
    termMonths: 360,        // 30년
    repaymentType: 'equal-payment',
  },
  setLoanParams: (params) =>
    set((state) => ({ loanParams: { ...state.loanParams, ...params } })),
}))
