'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { useHistoryStore } from '@/lib/store/historyStore'
import { formatRelativeTime } from '@/lib/utils/format'

const menuItems = [
  { href: '/compound', label: '복리 계산기', emoji: '📊' },
  { href: '/loan', label: '대출 계산기', emoji: '🏦' },
  { href: '/tax', label: '세금 계산기', emoji: '💰' },
  { href: '/unit', label: '단위 변환기', emoji: '📐' },
  { href: '/dday', label: 'D-Day', emoji: '📅' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const entries = useHistoryStore((s) => s.entries)
  const [mounted, setMounted] = useState(false)
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), [])

  return (
    <aside className="w-60 shrink-0 bg-white border-r border-slate-200 flex flex-col min-h-screen">
      {/* 로고/타이틀 영역 */}
      <div className="px-4 py-5">
        <h1 className="text-lg font-bold text-slate-900">Super Calculator</h1>
      </div>

      {/* 메뉴 */}
      <nav className="flex-1 px-3 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              )}
            >
              <span>{item.emoji}</span>
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* 구분선 */}
      <div className="px-3 py-2">
        <Separator />
      </div>

      {/* 히스토리 섹션 */}
      <div className="px-4 py-3">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
          최근 계산
        </p>
        {!mounted ? null : entries.length === 0 ? (
          <p className="text-xs text-slate-400 px-2">최근 계산 없음</p>
        ) : (
          <div className="flex flex-col gap-1">
            {entries.map((entry) => (
              <Link
                key={entry.id}
                href={`/${entry.type}`}
                className="flex flex-col gap-0.5 rounded-md px-2 py-1.5 hover:bg-slate-100 transition-colors"
              >
                <p className="text-xs text-slate-700 truncate">{entry.label}</p>
                <p className="text-xs text-slate-400">{formatRelativeTime(entry.timestamp)}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </aside>
  )
}
