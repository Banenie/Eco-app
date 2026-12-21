import type { Material } from '@/types'

export const MATERIALS: { id: Material; label: string; unit: 'kg' | 'pcs' | 'l' }[] = [
  { id: 'paper', label: 'Бумага', unit: 'kg' },
  { id: 'plastic', label: 'Пластик', unit: 'kg' },
  { id: 'glass', label: 'Стекло', unit: 'kg' },
  { id: 'metal', label: 'Металл', unit: 'kg' },
  { id: 'other', label: 'Другое', unit: 'kg' },
]