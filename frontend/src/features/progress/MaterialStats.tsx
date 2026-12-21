interface MaterialStat {
  id: string
  label: string
  total: number
  unit: string
}

interface MaterialStatsProps {
  stats: MaterialStat[]
}

export default function MaterialStats({ stats }: MaterialStatsProps) {
  const totalAll = stats.reduce((sum, s) => sum + s.total, 0)

  return (
    <div className="space-y-4">
      {stats.map((s) => {
        const percent = totalAll > 0 ? (s.total / totalAll) * 100 : 0
        return (
          <div key={s.id}>
            <div className="flex justify-between text-sm">
              <span className="font-medium">{s.label}</span>
              <span className="text-gray-500">
                {s.total.toFixed(1)} {s.unit} / {percent.toFixed(1)}%
              </span>
            </div>
            <div className="mt-1 h-2 w-full rounded bg-gray-100">
              <div
                className="h-2 rounded bg-green-500 transition-all"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}