import {
  TREES_PER_TON,
  WATER_LITERS_PER_TON,
  SULFUR_KG_PER_TON,
  LIMESTONE_KG_PER_TON,
} from '@/shared/utils/units'

interface SavedSummaryProps {
  totalKg: number
}

export default function SavedSummary({ totalKg }: SavedSummaryProps) {
  const tons = totalKg / 1000

  const items = [
    { label: 'деревьев', value: tons * TREES_PER_TON },
    { label: 'тонн воды', value: tons * WATER_LITERS_PER_TON / 1000 },
    { label: 'кг серы', value: tons * SULFUR_KG_PER_TON },
    { label: 'кг известняка', value: tons * LIMESTONE_KG_PER_TON },
  ]

  return (
    <section className="rounded-lg border border-green-200 bg-green-50 p-6">
      <h2 className="text-lg font-semibold text-green-900">Ты спас</h2>
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="text-center">
            <div className="text-2xl font-bold text-green-800">
              {item.value.toFixed(1)}
            </div>
            <div className="text-xs text-green-700">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}