import { useProgress } from '@/shared/hooks/useProgress'
import ProgressCircle from '@/features/progress/ProgressCircle'
import SavedSummary from '@/features/progress/SavedSummary'
import RandomFact from '@/features/progress/RandomFact'
import MaterialStats from '@/features/progress/MaterialStats'
import BadgesList from '@/features/progress/BadgesList'
import RandomComparison from '@/features/progress/RandomComparison'

const GOALS = [10, 25, 50, 100, 200, 500]

export default function Home() {
  const { totalKg, byMaterial, badges, comparison, loading } = useProgress()

  if (loading) return <div className="p-8">Загрузка...</div>

  const currentGoal = GOALS.find((g) => totalKg < g) ?? null
  const allDone = currentGoal === null
  const progressPercent = currentGoal
    ? Math.min((totalKg / currentGoal) * 100, 100)
    : 100
  const remaining = currentGoal ? Math.max(currentGoal - totalKg, 0) : 0

  return (
    <div className="mx-auto max-w-3xl space-y-8 p-8">
      <section className="flex flex-col items-center">
        <ProgressCircle
          value={totalKg}
          max={currentGoal ?? totalKg}
          label={allDone ? 'все цели достигнуты' : `из ${currentGoal} кг`}
          unit="кг сдано"
        />
        <div className="mt-4 w-full max-w-sm">
          <div className="flex justify-between text-xs text-gray-500">
            <span>Мини-цель</span>
            <span>
              {allDone ? '🎉 всё пройдено' : `${remaining.toFixed(1)} кг до ${currentGoal} кг`}
            </span>
          </div>
          <div className="mt-1 h-2 w-full rounded bg-gray-100">
            <div
              className="h-2 rounded bg-green-500 transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      <RandomComparison text={comparison?.text ?? null} />
      <SavedSummary totalKg={totalKg} />
      <RandomFact />

      <section>
        <h2 className="mb-3 text-lg font-semibold">Статистика по материалам</h2>
        <MaterialStats
          stats={byMaterial.map((m) => ({
            id: m.id,
            label: m.label,
            total: m.total,
            unit: m.unit,
          }))}
        />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Мои награды</h2>
        <BadgesList badges={badges} />
      </section>
    </div>
  )
}