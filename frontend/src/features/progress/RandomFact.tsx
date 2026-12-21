import { useMemo } from 'react'
import { Link } from 'react-router'
import { FACTS } from '@/shared/data/facts'

export default function RandomFact() {
  const fact = useMemo(() => FACTS[Math.floor(Math.random() * FACTS.length)], [])

  return (
    <Link
      to="/learn"
      className="block rounded-lg border border-green-200 bg-green-50 p-4 transition hover:border-green-400 hover:bg-green-100"
    >
      <div className="flex items-center justify-between">
        <div className="text-xs font-semibold uppercase text-green-700">Интересный факт:</div>
        <span className="text-green-700">→</span>
      </div>
      <p className="mt-1 text-sm text-green-900">{fact}</p>
    </Link>
  )
}