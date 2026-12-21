import { useEffect, useState } from 'react'
import { getProgress, type ProgressResponse } from '@/shared/storage/storage'

export function useProgress() {
  const [data, setData] = useState<ProgressResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const reload = () => {
    setLoading(true)
    getProgress()
      .then((d) => {
        setData(d)
        setError(null)
      })
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    reload()
  }, [])

  return {
    data,
    loading,
    error,
    reload,
    totalKg: data?.total_kg ?? 0,
    byMaterial: data?.by_material ?? [],
    badges: data?.badges ?? [],
    comparison: data?.comparison ?? null,
    quizResults: data?.quiz_results ?? {},
    articlesRead: data?.articles_read ?? [],
  }
}