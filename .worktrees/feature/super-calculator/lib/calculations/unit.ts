export type UnitCategory = 'realestate' | 'weight' | 'length' | 'area' | 'temperature'

export interface UnitDefinition {
  id: string
  label: string
  toBase: (value: number) => number   // 해당 단위 → base 단위로 변환
  fromBase: (value: number) => number // base 단위 → 해당 단위로 변환
}

export interface UnitCategoryDefinition {
  id: UnitCategory
  label: string
  units: UnitDefinition[]
}

// 카테고리별 단위 정의
export const UNIT_CATEGORIES: UnitCategoryDefinition[] = [
  {
    id: 'realestate',
    label: '부동산',
    units: [
      { id: 'pyeong', label: '평', toBase: v => v * 3.30579, fromBase: v => v / 3.30579 },
      { id: 'sqm', label: '㎡', toBase: v => v, fromBase: v => v },  // base = ㎡
    ]
  },
  {
    id: 'weight',
    label: '무게',
    units: [
      { id: 'kg', label: 'kg', toBase: v => v * 1000, fromBase: v => v / 1000 },
      { id: 'g', label: 'g', toBase: v => v, fromBase: v => v },     // base = g
      { id: 'lb', label: 'lb', toBase: v => v * 453.592, fromBase: v => v / 453.592 },
      { id: 'oz', label: 'oz', toBase: v => v * 28.3495, fromBase: v => v / 28.3495 },
    ]
  },
  {
    id: 'length',
    label: '길이',
    units: [
      { id: 'm', label: 'm', toBase: v => v * 100, fromBase: v => v / 100 },
      { id: 'cm', label: 'cm', toBase: v => v, fromBase: v => v },   // base = cm
      { id: 'km', label: 'km', toBase: v => v * 100000, fromBase: v => v / 100000 },
      { id: 'ft', label: 'ft', toBase: v => v * 30.48, fromBase: v => v / 30.48 },
      { id: 'inch', label: 'inch', toBase: v => v * 2.54, fromBase: v => v / 2.54 },
      { id: 'mile', label: 'mile', toBase: v => v * 160934, fromBase: v => v / 160934 },
    ]
  },
  {
    id: 'area',
    label: '넓이',
    units: [
      { id: 'sqm', label: '㎡', toBase: v => v, fromBase: v => v },  // base = ㎡
      { id: 'pyeong', label: '평', toBase: v => v * 3.30579, fromBase: v => v / 3.30579 },
      { id: 'sqft', label: 'ft²', toBase: v => v * 0.092903, fromBase: v => v / 0.092903 },
      { id: 'sqkm', label: 'km²', toBase: v => v * 1000000, fromBase: v => v / 1000000 },
    ]
  },
  {
    id: 'temperature',
    label: '온도',
    units: [
      { id: 'celsius', label: '°C', toBase: v => v, fromBase: v => v },  // base = °C
      { id: 'fahrenheit', label: '°F', toBase: v => (v - 32) * 5/9, fromBase: v => v * 9/5 + 32 },
      { id: 'kelvin', label: 'K', toBase: v => v - 273.15, fromBase: v => v + 273.15 },
    ]
  },
]

// 변환 함수
export function convert(value: number, fromUnit: UnitDefinition, toUnit: UnitDefinition): number {
  const baseValue = fromUnit.toBase(value)
  return toUnit.fromBase(baseValue)
}
