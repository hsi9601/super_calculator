import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { HistoryEntry } from '@/types'

interface HistoryStore {
  entries: HistoryEntry[]
  addEntry: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void
  clearHistory: () => void
}

export const useHistoryStore = create<HistoryStore>()(
  persist(
    (set) => ({
      entries: [],
      addEntry: (entry) => set((state) => {
        const newEntry: HistoryEntry = {
          ...entry,
          id: crypto.randomUUID(),
          timestamp: Date.now(),
        }
        // 최대 5개 유지, 최신순
        const updated = [newEntry, ...state.entries].slice(0, 5)
        return { entries: updated }
      }),
      clearHistory: () => set({ entries: [] }),
    }),
    { name: 'calculator-history' }
  )
)
