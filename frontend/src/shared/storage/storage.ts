import type { Submission, Article, Quiz } from '@/types'

async function api<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json()
}

export function getSubmissions(): Promise<Submission[]> {
  return api('/api/submissions')
}

export function addSubmission(sub: Omit<Submission, 'id'>): Promise<Submission> {
  return api('/api/submissions', {
    method: 'POST',
    body: JSON.stringify(sub),
  })
}

export function deleteSubmission(id: string): Promise<void> {
  return api(`/api/submissions/${id}`, { method: 'DELETE' })
}

export function getArticles(): Promise<Array<{ id: string; title: string; tag: string; read_time: number }>> {
  return api('/api/articles')
}

export function getArticle(id: string): Promise<Article> {
  return api(`/api/articles/${id}`)
}

export function markArticleRead(id: string): Promise<void> {
  return api(`/api/articles/${id}/read`, { method: 'POST' })
}

export function getQuizzes(): Promise<Array<{ id: string; title: string; description: string; question_count: number }>> {
  return api('/api/quizzes')
}

export function getQuiz(id: string): Promise<Quiz> {
  return api(`/api/quizzes/${id}`)
}

export function submitQuiz(id: string, answers: Record<string, number>): Promise<{ score: number; total: number }> {
  return api(`/api/quizzes/${id}/submit`, {
    method: 'POST',
    body: JSON.stringify({ answers }),
  })
}

export function getLocations(): Promise<Array<{ id: string; name: string; address: string; lat: number; lng: number }>> {
  return api('/api/locations')
}

export interface ProgressResponse {
  total_kg: number
  by_material: Array<{ id: string; label: string; total: number; unit: string }>
  badges: Array<{ id: string; title: string; description: string; earned: boolean }>
  quiz_results: Record<string, { score: number; total: number }>
  articles_read: string[]
  comparison: { id: string; text: string } | null
}

export function getProgress(): Promise<ProgressResponse> {
  return api('/api/progress')
}