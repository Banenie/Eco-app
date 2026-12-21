import { useState } from 'react'
import { MATERIALS } from '@/shared/data/materials'
import { addSubmission } from '@/shared/storage/storage'
import type { Material, RecyclingLocation } from '@/types'

interface SubmissionFormProps {
  location: RecyclingLocation
  onClose: () => void
  onSaved: () => void
}

export default function SubmissionForm({ location, onClose, onSaved }: SubmissionFormProps) {
  const [material, setMaterial] = useState<Material>('paper')
  const [amount, setAmount] = useState('')

  const selectedMaterial = MATERIALS.find((m) => m.id === material)!

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const value = parseFloat(amount)
    if (!value || value <= 0) return

    await addSubmission({
      material,
      amount: value,
      unit: selectedMaterial.unit,
      date: new Date().toISOString(),
      location_id: location.id,
    })
    onSaved()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-lg bg-white p-6 shadow-lg"
      >
        <h2 className="text-lg font-semibold">Сдать в «{location.name}»</h2>

        <label className="mt-4 block text-sm font-medium">Материал</label>
        <select
          value={material}
          onChange={(e) => setMaterial(e.target.value as Material)}
          className="mt-1 w-full rounded border px-3 py-2"
        >
          {MATERIALS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>

        <label className="mt-4 block text-sm font-medium">
          Количество ({selectedMaterial.unit})
        </label>
        <input
          type="number"
          min="0"
          step="0.1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          className="mt-1 w-full rounded border px-3 py-2"
        />

        <div className="mt-6 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded border px-3 py-2 text-sm"
          >
            Отмена
          </button>
          <button
            type="submit"
            className="flex-1 rounded bg-green-600 px-3 py-2 text-sm text-white hover:bg-green-700"
          >
            Сохранить
          </button>
        </div>
      </form>
    </div>
  )
}