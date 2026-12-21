import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getArticles, getQuizzes, getProgress } from '@/shared/storage/storage'

type Filter = 'all' | 'articles' | 'quizzes'

export default function Learn() {
  const [articles, setArticles] = useState<Array<{ id: string; title: string; tag: string; read_time: number }>>([])
  const [quizzes, setQuizzes] = useState<Array<{ id: string; title: string; description: string; question_count: number }>>([])
  const [articlesRead, setArticlesRead] = useState<string[]>([])
  const [quizResults, setQuizResults] = useState<Record<string, { score: number; total: number }>>({})
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    getArticles().then(setArticles)
    getQuizzes().then(setQuizzes)
    getProgress().then((p) => {
      setArticlesRead(p.articles_read)
      setQuizResults(p.quiz_results)
    })
  }, [])

  const q = query.trim().toLowerCase()

  const filteredArticles =
    filter === 'quizzes'
      ? []
      : articles.filter((a) => a.title.toLowerCase().includes(q))

  const filteredQuizzes =
    filter === 'articles'
      ? []
      : quizzes.filter((z) => z.title.toLowerCase().includes(q))

  return (
    <div className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-bold">Статьи и квизы</h1>

      <div className="mt-4 flex gap-2">
        <input
          type="text"
          placeholder="Поиск..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 rounded border px-3 py-2"
        />
        <div className="flex gap-1">
          {(['all', 'articles', 'quizzes'] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded px-3 py-2 text-sm ${
                filter === f ? 'bg-green-600 text-white' : 'border'
              }`}
            >
              {f === 'all' ? 'Все' : f === 'articles' ? 'Статьи' : 'Квизы'}
            </button>
          ))}
        </div>
      </div>

      {filteredArticles.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-semibold">Статьи</h2>
          <div className="space-y-3">
            {filteredArticles.map((a) => (
              <Link
                key={a.id}
                to={`/learn/article/${a.id}`}
                className="block rounded-lg border p-4 hover:border-green-500"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{a.title}</span>
                  {articlesRead.includes(a.id) && (
                    <span className="text-xs text-green-600">✓ прочитано</span>
                  )}
                </div>
                <div className="mt-1 text-sm text-gray-500">
                  {a.tag} · {a.read_time} мин
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {filteredQuizzes.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-semibold">Квизы</h2>
          <div className="space-y-3">
            {filteredQuizzes.map((z) => (
              <Link
                key={z.id}
                to={`/learn/quiz/${z.id}`}
                className="block rounded-lg border p-4 hover:border-green-500"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{z.title}</span>
                  {quizResults[z.id] && (
                    <span className="text-xs text-green-600">
                      ✓ {quizResults[z.id].score}/{quizResults[z.id].total}
                    </span>
                  )}
                </div>
                <div className="mt-1 text-sm text-gray-500">{z.description}</div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {filteredArticles.length === 0 && filteredQuizzes.length === 0 && (
        <p className="mt-8 text-gray-500">Ничего не найдено.</p>
      )}
    </div>
  )
}