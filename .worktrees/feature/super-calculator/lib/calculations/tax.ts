// 2025년 기준 소득세 과세표준 구간 (연 기준)
const INCOME_TAX_BRACKETS = [
  { limit: 14_000_000, rate: 0.06, deduction: 0 },
  { limit: 50_000_000, rate: 0.15, deduction: 1_260_000 },
  { limit: 88_000_000, rate: 0.24, deduction: 5_760_000 },
  { limit: 150_000_000, rate: 0.35, deduction: 15_440_000 },
  { limit: 300_000_000, rate: 0.38, deduction: 19_940_000 },
  { limit: 500_000_000, rate: 0.40, deduction: 25_940_000 },
  { limit: 1_000_000_000, rate: 0.42, deduction: 35_940_000 },
  { limit: Infinity, rate: 0.45, deduction: 65_940_000 },
]

/**
 * 근로소득공제 계산 (2025년 기준)
 */
function calcEmploymentDeduction(annualSalary: number): number {
  if (annualSalary <= 5_000_000) {
    return annualSalary * 0.7
  } else if (annualSalary <= 15_000_000) {
    return 3_500_000 + (annualSalary - 5_000_000) * 0.4
  } else if (annualSalary <= 45_000_000) {
    return 7_500_000 + (annualSalary - 15_000_000) * 0.15
  } else if (annualSalary <= 100_000_000) {
    return 12_000_000 + (annualSalary - 45_000_000) * 0.05
  } else {
    return 14_750_000 // 최대 한도
  }
}

/**
 * 소득세 산출세액 계산 (과세표준 기반)
 */
function calcIncomeTax(taxableIncome: number): number {
  if (taxableIncome <= 0) return 0

  for (const bracket of INCOME_TAX_BRACKETS) {
    if (taxableIncome <= bracket.limit) {
      return Math.floor(taxableIncome * bracket.rate - bracket.deduction)
    }
  }
  return 0
}

export interface SalaryResult {
  annualGross: number           // 연봉 (세전)
  monthlyGross: number          // 월 세전 급여
  nationalPension: number       // 국민연금 (월)
  healthInsurance: number       // 건강보험 (월)
  longTermCare: number          // 장기요양보험 (월)
  employmentInsurance: number   // 고용보험 (월)
  incomeTax: number             // 근로소득세 (월, 간이세액)
  localIncomeTax: number        // 지방소득세 (월)
  totalDeduction: number        // 총 공제액 (월)
  monthlyNet: number            // 월 실수령액
  annualNet: number             // 연 실수령액
}

export function calcSalary(annualSalary: number): SalaryResult {
  const monthlyGross = annualSalary / 12

  // 국민연금: 월급여 × 4.5%, 상한: 기준소득월액 6,170,000원 × 4.5% = 277,650원
  const nationalPension = Math.min(Math.floor(monthlyGross * 0.045), 277_650)

  // 건강보험: 월급여 × 3.545%
  const healthInsurance = Math.floor(monthlyGross * 0.03545)

  // 장기요양보험: 건강보험료 × 12.95%
  const longTermCare = Math.floor(healthInsurance * 0.1295)

  // 고용보험: 월급여 × 0.9%
  const employmentInsurance = Math.floor(monthlyGross * 0.009)

  // 근로소득세: 연 소득세 / 12
  const employmentDeduction = calcEmploymentDeduction(annualSalary)
  const taxableIncome = Math.max(annualSalary - employmentDeduction, 0)
  const annualIncomeTax = calcIncomeTax(taxableIncome)
  const incomeTax = Math.floor(annualIncomeTax / 12)

  // 지방소득세: 근로소득세 × 10%
  const localIncomeTax = Math.floor(incomeTax * 0.1)

  const totalDeduction =
    nationalPension +
    healthInsurance +
    longTermCare +
    employmentInsurance +
    incomeTax +
    localIncomeTax

  const monthlyNet = Math.floor(monthlyGross) - totalDeduction
  const annualNet = monthlyNet * 12

  return {
    annualGross: annualSalary,
    monthlyGross: Math.floor(monthlyGross),
    nationalPension,
    healthInsurance,
    longTermCare,
    employmentInsurance,
    incomeTax,
    localIncomeTax,
    totalDeduction,
    monthlyNet,
    annualNet,
  }
}

// ---------------------------------------------------------------------------
// VAT 계산
// ---------------------------------------------------------------------------

export interface VatResult {
  supplyAmount: number    // 공급가액 (부가세 제외)
  vatAmount: number       // 부가세
  totalAmount: number     // 합계 (공급가액 + 부가세)
}

export type VatMode = 'exclusive' | 'inclusive'

export function calcVat(amount: number, mode: VatMode): VatResult {
  if (mode === 'exclusive') {
    // 공급가액 입력 → VAT 계산
    const supplyAmount = Math.round(amount)
    const vatAmount = Math.round(supplyAmount * 0.1)
    return {
      supplyAmount,
      vatAmount,
      totalAmount: supplyAmount + vatAmount,
    }
  } else {
    // 공급대가(VAT포함) 입력 → 역산
    const totalAmount = Math.round(amount)
    const supplyAmount = Math.round(totalAmount / 1.1)
    const vatAmount = totalAmount - supplyAmount
    return {
      supplyAmount,
      vatAmount,
      totalAmount,
    }
  }
}

// ---------------------------------------------------------------------------
// 프리랜서 3.3% 정산
// ---------------------------------------------------------------------------

export interface FreelanceResult {
  grossIncome: number        // 수입금액
  withholdingTax: number     // 원천징수세액 (3%)
  localTax: number           // 지방소득세 (0.3%)
  totalTax: number           // 총 세금 (3.3%)
  netIncome: number          // 실수령액
}

export function calcFreelance(grossIncome: number): FreelanceResult {
  const withholdingTax = Math.floor(grossIncome * 0.03)
  const localTax = Math.floor(grossIncome * 0.003)
  const totalTax = withholdingTax + localTax
  const netIncome = grossIncome - totalTax

  return {
    grossIncome,
    withholdingTax,
    localTax,
    totalTax,
    netIncome,
  }
}
