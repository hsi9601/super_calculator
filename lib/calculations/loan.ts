export type RepaymentType = 'equal-payment' | 'equal-principal' | 'bullet'

export interface LoanParams {
  principal: number        // 대출 원금 (원)
  annualRate: number       // 연이율 (%)
  termMonths: number       // 대출 기간 (개월)
  repaymentType: RepaymentType
}

export interface MonthlyPayment {
  month: number
  payment: number          // 월 납부액
  principal: number        // 원금 상환액
  interest: number         // 이자액
  remainingBalance: number // 잔여 원금
}

export interface LoanResult {
  monthlyPayment: number     // 첫 회 월 납부액 (원금균등은 첫 회)
  totalPayment: number       // 총 납부액
  totalInterest: number      // 총 이자
  schedule: MonthlyPayment[] // 전체 상환 스케줄
}

// 원리금균등상환 (Equal Payment / EMI)
// M = P * [r(1+r)^n] / [(1+r)^n - 1]
export function calcEqualPayment(params: LoanParams): LoanResult {
  const { principal, annualRate, termMonths } = params
  const r = annualRate / 100 / 12
  const n = termMonths

  let monthlyPayment: number
  if (r === 0) {
    monthlyPayment = principal / n
  } else {
    const factor = Math.pow(1 + r, n)
    monthlyPayment = Math.round((principal * r * factor) / (factor - 1))
  }

  const schedule: MonthlyPayment[] = []
  let remaining = principal

  for (let month = 1; month <= n; month++) {
    const interest = Math.round(remaining * r)
    let principalPayment: number

    if (month === n) {
      // 마지막 회차: 잔여 원금 전부 상환 (부동소수점 오차 처리)
      principalPayment = remaining
    } else {
      principalPayment = Math.max(0, monthlyPayment - interest)
    }

    remaining = Math.round(remaining - principalPayment)

    schedule.push({
      month,
      payment: principalPayment + interest,
      principal: principalPayment,
      interest,
      remainingBalance: remaining,
    })
  }

  const totalPayment = schedule.reduce((sum, row) => sum + row.payment, 0)
  const totalInterest = totalPayment - principal

  return {
    monthlyPayment,
    totalPayment,
    totalInterest,
    schedule,
  }
}

// 원금균등상환 (Equal Principal)
// 매월 동일 원금 = P/n, 이자 = 잔여원금 * r
export function calcEqualPrincipal(params: LoanParams): LoanResult {
  const { principal, annualRate, termMonths } = params
  const r = annualRate / 100 / 12
  const n = termMonths
  const principalPerMonth = Math.round(principal / n)

  const schedule: MonthlyPayment[] = []
  let remaining = principal

  for (let month = 1; month <= n; month++) {
    const interest = Math.round(remaining * r)
    const principalPayment = month === n ? remaining : principalPerMonth
    remaining = Math.round(remaining - principalPayment)

    schedule.push({
      month,
      payment: principalPayment + interest,
      principal: principalPayment,
      interest,
      remainingBalance: remaining,
    })
  }

  const totalPayment = schedule.reduce((sum, row) => sum + row.payment, 0)
  const totalInterest = totalPayment - principal
  const firstMonthlyPayment = schedule[0]?.payment ?? 0

  return {
    monthlyPayment: firstMonthlyPayment,
    totalPayment,
    totalInterest,
    schedule,
  }
}

// 만기일시상환 (Bullet)
// 매월 이자만 납부, 만기 시 원금 일시 상환
export function calcBullet(params: LoanParams): LoanResult {
  const { principal, annualRate, termMonths } = params
  const r = annualRate / 100 / 12
  const n = termMonths

  const monthlyInterest = Math.round(principal * r)

  const schedule: MonthlyPayment[] = []

  for (let month = 1; month <= n; month++) {
    const isLast = month === n
    const principalPayment = isLast ? principal : 0
    const payment = monthlyInterest + principalPayment

    schedule.push({
      month,
      payment,
      principal: principalPayment,
      interest: monthlyInterest,
      remainingBalance: isLast ? 0 : principal,
    })
  }

  const totalPayment = schedule.reduce((sum, row) => sum + row.payment, 0)
  const totalInterest = totalPayment - principal

  return {
    monthlyPayment: monthlyInterest,
    totalPayment,
    totalInterest,
    schedule,
  }
}

// 통합 함수
export function calcLoan(params: LoanParams): LoanResult {
  switch (params.repaymentType) {
    case 'equal-payment':
      return calcEqualPayment(params)
    case 'equal-principal':
      return calcEqualPrincipal(params)
    case 'bullet':
      return calcBullet(params)
  }
}

// 3가지 방식 비교용 (차트에 사용)
export function calcLoanComparison(params: Omit<LoanParams, 'repaymentType'>): {
  equalPayment: LoanResult
  equalPrincipal: LoanResult
  bullet: LoanResult
} {
  return {
    equalPayment: calcEqualPayment({ ...params, repaymentType: 'equal-payment' }),
    equalPrincipal: calcEqualPrincipal({ ...params, repaymentType: 'equal-principal' }),
    bullet: calcBullet({ ...params, repaymentType: 'bullet' }),
  }
}
