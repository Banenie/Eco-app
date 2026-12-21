import type { Badge } from '@/types'

interface BadgesListProps {
  badges: Badge[]
}

export default function BadgesList({ badges }: BadgesListProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {badges.map((badge) => (
        <div
          key={badge.id}
          title={badge.description}
          className={`flex flex-col items-center justify-center rounded-lg border px-3 py-4 text-center transition ${
            badge.earned
              ? 'border-green-500 bg-green-50 text-green-800'
              : 'border-gray-200 bg-gray-50 text-gray-400'
          }`}
        >
          <span className="text-2xl">{badge.earned ? '🏆' : '🔒'}</span>
          <span className="mt-1 text-sm font-medium">{badge.title}</span>
          <span className="mt-0.5 text-xs">{badge.description}</span>
        </div>
      ))}
    </div>
  )
}