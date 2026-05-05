export type CalculatorType = 'compound' | 'loan' | 'tax' | 'unit' | 'dday'

export interface HistoryEntry {
  id: string
  type: CalculatorType
  label: string
  timestamp: number
  params: Record<string, unknown>
}
