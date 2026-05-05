import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface DdayItem {
  id: string
  label: string        // 이름 (예: "청약 만기일")
  targetDate: string   // ISO 날짜 문자열 (YYYY-MM-DD)
  createdAt: number    // timestamp
}

interface DdayStore {
  items: DdayItem[]
  addItem: (item: Omit<DdayItem, 'id' | 'createdAt'>) => void
  removeItem: (id: string) => void
}

export const useDdayStore = create<DdayStore>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) => set((state) => ({
        items: state.items.length >= 10
          ? state.items   // 최대 10개 제한
          : [...state.items, { ...item, id: crypto.randomUUID(), createdAt: Date.now() }]
      })),
      removeItem: (id) => set((state) => ({ items: state.items.filter(i => i.id !== id) })),
    }),
    { name: 'dday-storage' }
  )
)

// D-Day 계산 유틸
export function calcDday(targetDate: string): number {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const target = new Date(targetDate)
  target.setHours(0, 0, 0, 0)
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
}
