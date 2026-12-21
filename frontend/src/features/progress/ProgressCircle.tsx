interface ProgressCircleProps {
  value: number
  max: number
  label: string
  unit: string
}

export default function ProgressCircle({ value, max, label, unit }: ProgressCircleProps) {
  const size = 220
  const stroke = 16
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const percent = Math.min(value / max, 1)
  const offset = circumference * (1 - percent)

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#16a34a"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-4xl font-bold">{value.toFixed(1)}</div>
        <div className="text-sm text-gray-500">{unit}</div>
        <div className="mt-1 text-xs text-gray-400">{label}</div>
      </div>
    </div>
  )
}