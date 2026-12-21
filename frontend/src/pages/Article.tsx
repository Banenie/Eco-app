import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import { getArticle, markArticleRead } from '@/shared/storage/storage'
import type { Article as ArticleType } from '@/types'

export default function Article() {
  const { id } = useParams()
  const [article, setArticle] = useState<ArticleType | null>(null)

  useEffect(() => {
    if (!id) return
    getArticle(id).then((a) => {
      setArticle(a)
      markArticleRead(id)
    })
  }, [id])

  if (!article) return <div className="p-8">Загрузка...</div>

  return (
    <div className="mx-auto max-w-2xl p-8">
      <Link to="/learn" className="text-sm text-green-600">← Назад</Link>
      <h1 className="mt-4 text-2xl font-bold">{article.title}</h1>
      <div className="mt-1 text-sm text-gray-500">
        {article.tag} · {article.read_time} мин
      </div>
      <div className="prose mt-6 whitespace-pre-wrap">{article.content}</div>
    </div>
  )
}