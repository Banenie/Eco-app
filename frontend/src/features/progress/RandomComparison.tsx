interface RandomComparisonProps {
  text: string | null
}

export default function RandomComparison({ text }: RandomComparisonProps) {
  if (!text) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-900">
        Сдай первый материал — и увидишь, что ты спас.
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-green-200 bg-green-50 p-4">
      <div className="text-xs font-semibold uppercase text-green-700">Твой вклад</div>
      <p className="mt-1 text-lg font-medium text-green-900">{text}</p>
    </div>
  )
}