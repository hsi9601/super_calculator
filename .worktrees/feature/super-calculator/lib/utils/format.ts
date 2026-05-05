/**
 * 숫자를 한국 단위(억/만)로 포맷
 * 1억 이상: "X억 Y만 원" (Y가 0이면 "X억 원")
 * 1만 이상: "X만 원"
 * 1만 미만: "X원"
 */
export function formatKRW(value: number): string {
  const rounded = Math.round(value)
  const eok = Math.floor(rounded / 100_000_000)
  const remainder = rounded % 100_000_000
  const man = Math.floor(remainder / 10_000)

  if (eok > 0) {
    if (man > 0) {
      return `${eok.toLocaleString('ko-KR')}억 ${man.toLocaleString('ko-KR')}만 원`
    }
    return `${eok.toLocaleString('ko-KR')}억 원`
  }

  if (man > 0) {
    const below = rounded % 10_000
    if (below > 0) {
      return `${man.toLocaleString('ko-KR')}만 ${below.toLocaleString('ko-KR')}원`
    }
    return `${man.toLocaleString('ko-KR')}만 원`
  }

  return `${rounded.toLocaleString('ko-KR')}원`
}

/**
 * 숫자를 콤마 구분 포맷 (단위 없음)
 * 예: 1,234,567
 */
export function formatNumber(value: number): string {
  return value.toLocaleString('ko-KR')
}

/**
 * 퍼센트 포맷
 * 예: 3.50%
 */
export function formatPercent(value: number, decimals = 2): string {
  return `${value.toFixed(decimals)}%`
}

/**
 * JetBrains Mono 폰트용 클래스명 (tabular-nums 포함)
 */
export const monoClass = 'font-mono tabular-nums'

/**
 * 타임스탬프를 상대적 시간 문자열로 포맷
 * 예: "방금 전", "5분 전", "2시간 전", "3일 전"
 */
export function formatRelativeTime(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000)
  if (seconds < 60) return '방금 전'
  if (seconds < 3600) return `${Math.floor(seconds / 60)}분 전`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}시간 전`
  return `${Math.floor(seconds / 86400)}일 전`
}
