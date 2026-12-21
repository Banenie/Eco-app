import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import { getQuiz, submitQuiz } from '@/shared/storage/storage'
import type { Quiz as QuizType } from '@/types'

export default function Quiz() {
  const { id } = useParams()
  const [quiz, setQuiz] = useState<QuizType | null>(null)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [result, setResult] = useState<{ score: number; total: number } | null>(null)

  useEffect(() => {
    if (!id) return
    getQuiz(id).then(setQuiz)
  }, [id])

  if (!quiz) return <div className="p-8">Загрузка...</div>

  const handleSubmit = async () => {
    if (!id) return
    const res = await submitQuiz(id, answers)
    setResult(res)
  }

  return (
    <div className="mx-auto max-w-2xl p-8">
      <Link to="/learn" className="text-sm text-green-600">← Назад</Link>
      <h1 className="mt-4 text-2xl font-bold">{quiz.title}</h1>
      <p className="text-sm text-gray-500">{quiz.description}</p>

      <div className="mt-6 space-y-6">
        {quiz.questions.map((q, i) => (
          <div key={q.id}>
            <div className="font-medium">
              {i + 1}. {q.text}
            </div>
            <div className="mt-2 space-y-1">
              {q.options.map((opt, idx) => (
                <label key={idx} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name={q.id}
                    disabled={!!result}
                    checked={answers[q.id] === idx}
                    onChange={() => setAnswers({ ...answers, [q.id]: idx })}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
            {result && answers[q.id] !== q.correct_index && (
              <div className="mt-1 text-sm text-red-600">
                ✗ Правильный ответ: {q.options[q.correct_index]}
              </div>
            )}
            {result && answers[q.id] === q.correct_index && (
              <div className="mt-1 text-sm text-green-600">✓ Верно</div>
            )}
          </div>
        ))}
      </div>

      {!result ? (
        <button
          onClick={handleSubmit}
          disabled={Object.keys(answers).length < quiz.questions.length}
          className="mt-6 rounded bg-green-600 px-4 py-2 text-white disabled:opacity-50"
        >
          Проверить
        </button>
      ) : (
        <div className="mt-6 text-lg font-semibold">
          Результат: {result.score} / {result.total}
        </div>
      )}
    </div>
  )
}