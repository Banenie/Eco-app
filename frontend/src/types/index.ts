export type Material = 'paper' | 'plastic' | 'glass' | 'metal' | 'other'

export interface Submission {
  id: string
  material: Material
  amount: number
  unit: 'kg' | 'pcs' | 'l'
  date: string
  location_id: string | null
}

export interface Badge {
  id: string
  title: string
  description: string
  earned: boolean
}

export interface RecyclingLocation {
  id: string
  name: string
  address: string
  lat: number
  lng: number
}

export interface ArticleListItem {
  id: string
  title: string
  tag: string
  read_time: number
}

export interface Article extends ArticleListItem {
  content: string
}

export interface QuizListItem {
  id: string
  title: string
  description: string
  question_count: number
}

export interface QuizQuestion {
  id: string
  text: string
  options: string[]
  correct_index: number
}

export interface Quiz {
  id: string
  title: string
  description: string
  questions: QuizQuestion[]
}