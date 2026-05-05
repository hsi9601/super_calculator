'use client'

import { useState } from 'react'
import { useDdayStore } from '@/lib/store/ddayStore'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function DdayForm() {
  const [label, setLabel] = useState('')
  const [targetDate, setTargetDate] = useState('')
  const { addItem, items } = useDdayStore()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!label.trim() || !targetDate) return
    addItem({ label: label.trim(), targetDate })
    setLabel('')
    setTargetDate('')
  }

  const isAtLimit = items.length >= 10

  return (
    <Card>
      <CardHeader>
        <CardTitle>D-Day 추가</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="dday-label">이름</Label>
            <Input
              id="dday-label"
              placeholder="예: 청약 만기일"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              disabled={isAtLimit}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="dday-date">날짜</Label>
            <Input
              id="dday-date"
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              disabled={isAtLimit}
            />
          </div>
          {isAtLimit && (
            <p className="text-xs text-slate-500">최대 10개까지 저장할 수 있습니다.</p>
          )}
          <Button
            type="submit"
            disabled={!label.trim() || !targetDate || isAtLimit}
            className="w-full"
          >
            추가
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
