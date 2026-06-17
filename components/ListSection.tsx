import type { Exercise } from "@/data/types"
import ExerciseCard from "./ExerciseCard"

interface ListSectionProps {
  title: string
  list: 1 | 2 | 3
  exercises: Exercise[]
}

export default function ListSection({ title, exercises }: ListSectionProps) {
  const sectionId = `list-${title.toLowerCase()}`
  const contentId = `${sectionId}-content`

  return (
    <section aria-labelledby={sectionId}>
      <details className="border border-gray-200 dark:border-zinc-700 rounded-lg group shadow-sm">
        <summary
          id={sectionId}
          aria-controls={contentId}
          className="sticky top-14 z-10 w-full flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-zinc-800 hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden [&::marker]:hidden"
        >
          <span className="font-semibold dark:text-zinc-100">
            Nível {title} ({exercises.length} exercício
            {exercises.length !== 1 ? "s" : ""})
          </span>
          <span className="text-gray-400 dark:text-zinc-500 group-open:rotate-180 transition-transform text-xs">
            ▼
          </span>
        </summary>
        <div
          id={contentId}
          role="region"
          aria-labelledby={sectionId}
          className="p-4 space-y-4"
        >
          {exercises.map((ex) => (
            <ExerciseCard key={ex.id} exercise={ex} />
          ))}
        </div>
      </details>
    </section>
  )
}
