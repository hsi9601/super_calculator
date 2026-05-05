'use client'

import { useDdayStore, calcDday } from '@/lib/store/ddayStore'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function formatDday(diff: number): string {
  if (diff === 0) return '오늘!'
  if (diff > 0) return `D-${diff} 남음`
  return `D+${Math.abs(diff)} 지남`
}

export default function DdayList() {
  const { items, removeItem } = useDdayStore()

  if (items.length === 0) {
    return (
      <p className="text-sm text-slate-400 text-center py-8">
        아직 D-Day 항목이 없습니다.
      </p>
    )
  }

  const sorted = [...items].sort((a, b) => {
    const da = calcDday(a.targetDate)
    const db = calcDday(b.targetDate)
    return da - db
  })

  return (
    <div className="flex flex-col gap-3">
      {sorted.map((item) => {
        const diff = calcDday(item.targetDate)
        const isToday = diff === 0
        const isPast = diff < 0

        return (
          <Card key={item.id}>
            <CardContent className="flex items-center justify-between py-4 px-5">
              <div className="flex flex-col gap-0.5">
                <p className="text-sm font-medium text-slate-900">{item.label}</p>
                <p className="text-xs text-slate-500">{item.targetDate}</p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    'text-sm font-bold font-mono tabular-nums',
                    isToday
                      ? 'text-emerald-600'
                      : isPast
                      ? 'text-slate-500'
                      : 'text-indigo-600'
                  )}
                >
                  {formatDday(diff)}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeItem(item.id)}
                  className="text-slate-400 hover:text-red-500 h-7 px-2"
                >
                  삭제
                </Button>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
