"use client"

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { UNIT_CATEGORIES, convert, type UnitCategory } from '@/lib/calculations/unit'
import { formatNumber, monoClass } from '@/lib/utils/format'

function formatResult(value: number): string {
  if (!isFinite(value)) return '—'
  if (value === 0) return '0'
  if (Math.abs(value) >= 1000) return formatNumber(Math.round(value * 10000) / 10000)
  if (Math.abs(value) < 1) return value.toPrecision(8).replace(/\.?0+$/, '')
  return (Math.round(value * 10000) / 10000).toString()
}

export default function UnitConverter() {
  const [activeCategory, setActiveCategory] = useState<UnitCategory>('realestate')
  const [inputValues, setInputValues] = useState<Record<UnitCategory, string>>({
    realestate: '',
    weight: '',
    length: '',
    area: '',
    temperature: '',
  })
  const [selectedUnits, setSelectedUnits] = useState<Record<UnitCategory, string>>({
    realestate: 'pyeong',
    weight: 'kg',
    length: 'm',
    area: 'sqm',
    temperature: 'celsius',
  })

  const categoryDef = UNIT_CATEGORIES.find(c => c.id === activeCategory)!
  const inputValue = inputValues[activeCategory]
  const selectedUnitId = selectedUnits[activeCategory]
  const fromUnit = categoryDef.units.find(u => u.id === selectedUnitId) ?? categoryDef.units[0]
  const numericValue = parseFloat(inputValue)
  const hasValue = inputValue !== '' && !isNaN(numericValue)

  return (
    <Tabs
      value={activeCategory}
      onValueChange={(val) => setActiveCategory(val as UnitCategory)}
    >
      <TabsList>
        {UNIT_CATEGORIES.map(cat => (
          <TabsTrigger key={cat.id} value={cat.id}>
            {cat.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {UNIT_CATEGORIES.map(cat => (
        <TabsContent key={cat.id} value={cat.id}>
          <Card>
            <CardHeader>
              <CardTitle>{cat.label} 단위 변환</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-6">
                {/* 입력 영역 */}
                <div className="flex flex-col gap-2">
                  <Label>입력값</Label>
                  <div className="flex gap-2 items-center">
                    <Input
                      type="number"
                      value={inputValues[cat.id as UnitCategory]}
                      onChange={(e) =>
                        setInputValues(prev => ({
                          ...prev,
                          [cat.id]: e.target.value,
                        }))
                      }
                      placeholder="숫자를 입력하세요"
                      className="flex-1"
                    />
                    <Select
                      value={selectedUnits[cat.id as UnitCategory]}
                      onValueChange={(val) =>
                        setSelectedUnits(prev => ({
                          ...prev,
                          [cat.id]: val,
                        }))
                      }
                    >
                      <SelectTrigger className="w-28">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {cat.units.map(unit => (
                          <SelectItem key={unit.id} value={unit.id}>
                            {unit.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* 결과 영역 */}
                {hasValue && (
                  <div className="flex flex-col gap-2">
                    <Label>변환 결과</Label>
                    <div className="flex flex-col gap-2">
                      {cat.units
                        .filter(u => u.id !== selectedUnits[cat.id as UnitCategory])
                        .map(toUnit => {
                          const fromUnitDef = cat.units.find(
                            u => u.id === selectedUnits[cat.id as UnitCategory]
                          ) ?? cat.units[0]
                          const result = convert(numericValue, fromUnitDef, toUnit)
                          return (
                            <div
                              key={toUnit.id}
                              className="flex items-center justify-between rounded-lg bg-muted/50 px-4 py-3"
                            >
                              <span className="text-sm text-muted-foreground">
                                {fromUnitDef.label} → {toUnit.label}
                              </span>
                              <span className={`text-sm font-medium ${monoClass}`}>
                                {formatResult(result)}{' '}
                                <span className="text-muted-foreground font-normal">
                                  {toUnit.label}
                                </span>
                              </span>
                            </div>
                          )
                        })}
                    </div>
                  </div>
                )}

                {!hasValue && (
                  <p className="text-sm text-muted-foreground">
                    값을 입력하면 다른 단위로 변환된 결과가 표시됩니다.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      ))}
    </Tabs>
  )
}
