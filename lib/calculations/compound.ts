import { create, all } from 'mathjs'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const math = create(all, { number: 'BigNumber', precision: 20 }) as any

export interface CompoundParams {
  principal: number
  additionalMonthly: number
  annualRate: number
  years: number
  months: number
  days: number
  compoundFrequency: 'daily' | 'monthly' | 'yearly'
}

export interface YearlyData {
  year: number
  balance: number
  totalInterest: number
  totalDeposit: number
}

export interface CompoundResult {
  finalAmount: number
  totalInterest: number
  totalDeposit: number
  yearlyData: YearlyData[]
}

function getN(compoundFrequency: CompoundParams['compoundFrequency']): number {
  if (compoundFrequency === 'daily') return 365
  if (compoundFrequency === 'monthly') return 12
  return 1
}

/**
 * 특정 일수 기간에 대한 복리 잔액 계산
 * principal: 원금
 * annualRate: 연이율 (% 단위)
 * n: 복리 주기 횟수/년
 * totalDays: 기간(일)
 * additionalMonthly: 월 적립액
 */
function calcBalanceAtDays(
  principal: number,
  annualRate: number,
  n: number,
  totalDays: number,
  additionalMonthly: number
): { balance: number; totalDeposit: number } {
  const P = math.bignumber(principal)
  const r = math.bignumber(annualRate).div(100)
  const nBig = math.bignumber(n)
  const totalDaysBig = math.bignumber(totalDays)

  // 원금 복리: P * (1 + r/n)^(n * totalDays/365)
  const ratePerPeriod = r.div(nBig)
  const exponent = nBig.mul(totalDaysBig.div(365))
  const principalGrown = P.mul(math.pow(math.add(1, ratePerPeriod), exponent))

  // 월 적립금 복리
  const totalMonths = Math.floor(totalDays / 30)
  let additionalGrown = math.bignumber(0)

  if (additionalMonthly > 0 && totalMonths > 0) {
    const addMonthly = math.bignumber(additionalMonthly)
    for (let m = 1; m <= totalMonths; m++) {
      // m번째 월 말에 적립, 남은 일수: totalDays - m*30
      const remainingDays = Math.max(0, totalDays - m * 30)
      const remainingDaysBig = math.bignumber(remainingDays)
      const expM = nBig.mul(remainingDaysBig.div(365))
      const grown = addMonthly.mul(math.pow(math.add(1, ratePerPeriod), expM))
      additionalGrown = additionalGrown.add(grown)
    }
  }

  const balance = principalGrown.add(additionalGrown)
  const totalDeposit = P.add(math.bignumber(additionalMonthly * totalMonths))

  return {
    balance: balance.toNumber(),
    totalDeposit: totalDeposit.toNumber(),
  }
}

export function calcCompound(params: CompoundParams): CompoundResult {
  const {
    principal,
    additionalMonthly,
    annualRate,
    years,
    months,
    days,
    compoundFrequency,
  } = params

  const totalDays = years * 365 + months * 30 + days
  const n = getN(compoundFrequency)

  if (totalDays <= 0 || annualRate <= 0) {
    const totalDeposit = principal + additionalMonthly * Math.floor(totalDays / 30)
    return {
      finalAmount: totalDeposit,
      totalInterest: 0,
      totalDeposit,
      yearlyData: [{ year: 0, balance: principal, totalInterest: 0, totalDeposit: principal }],
    }
  }

  // yearlyData: 0년차부터 연 단위 스냅샷
  const yearlyData: YearlyData[] = []

  // 0년차 (초기 상태)
  yearlyData.push({
    year: 0,
    balance: principal,
    totalInterest: 0,
    totalDeposit: principal,
  })

  const totalYears = years + (months > 0 || days > 0 ? 1 : 0)

  for (let y = 1; y <= Math.max(years, 1); y++) {
    const daysAtYear = y * 365
    if (daysAtYear > totalDays) break
    const { balance, totalDeposit } = calcBalanceAtDays(
      principal,
      annualRate,
      n,
      daysAtYear,
      additionalMonthly
    )
    yearlyData.push({
      year: y,
      balance: Math.round(balance),
      totalInterest: Math.round(balance - totalDeposit),
      totalDeposit: Math.round(totalDeposit),
    })
  }

  // 마지막 포인트: 실제 최종 기간 (totalDays가 정확히 year*365가 아닌 경우)
  const lastYearDays = Math.floor(totalDays / 365) * 365
  if (totalDays !== lastYearDays || yearlyData.length === 1) {
    const { balance, totalDeposit } = calcBalanceAtDays(
      principal,
      annualRate,
      n,
      totalDays,
      additionalMonthly
    )
    const finalYear = totalDays / 365

    // 마지막 포인트가 이미 추가되지 않은 경우만 추가
    const lastPoint = yearlyData[yearlyData.length - 1]
    if (Math.abs(lastPoint.year - finalYear) > 0.01) {
      yearlyData.push({
        year: parseFloat(finalYear.toFixed(2)),
        balance: Math.round(balance),
        totalInterest: Math.round(balance - totalDeposit),
        totalDeposit: Math.round(totalDeposit),
      })
    }
  }

  const { balance: finalAmount, totalDeposit } = calcBalanceAtDays(
    principal,
    annualRate,
    n,
    totalDays,
    additionalMonthly
  )

  const finalAmountRounded = Math.round(finalAmount)
  const totalDepositRounded = Math.round(totalDeposit)

  return {
    finalAmount: finalAmountRounded,
    totalInterest: finalAmountRounded - totalDepositRounded,
    totalDeposit: totalDepositRounded,
    yearlyData,
  }
}
