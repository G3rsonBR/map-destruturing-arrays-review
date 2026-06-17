import type { Exercise } from "@/data/types"
import ExerciseCard from "./ExerciseCard"

interface ListSectionProps {
  title: string
  list: 1 | 2 | 3
  exercises: Exercise[]
}

export default function ListSection({ title, exercises }: ListSectionProps) {
  return (
    <details className="border border-gray-200 rounded-lg overflow-hidden group">
      <summary className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden [&::marker]:hidden">
        <span className="font-semibold">
          Nível {title} ({exercises.length} exercício
          {exercises.length !== 1 ? "s" : ""})
        </span>
        <span className="text-gray-400 group-open:rotate-180 transition-transform text-xs">
          ▼
        </span>
      </summary>
      <div className="p-4 space-y-4">
        {exercises.map((ex) => (
          <ExerciseCard key={ex.id} exercise={ex} />
        ))}
      </div>
    </details>
  )
}
