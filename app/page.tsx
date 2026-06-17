import { getExercisesByList } from "@/data/exercises"
import ListSection from "@/components/ListSection"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="py-8 px-4 text-center">
        <h1 className="text-3xl font-bold dark:text-zinc-100">Review: Map e Desestruturação de Arrays</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-2">
          24 exercícios interativos sobre Map, Desestruturação de Arrays e operador Rest/Spread em JavaScript
        </p>
      </header>
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 pb-16 space-y-6">
        <ListSection title="Fácil" list={1} exercises={getExercisesByList(1)} />
        <ListSection title="Médio" list={2} exercises={getExercisesByList(2)} />
        <ListSection title="Difícil" list={3} exercises={getExercisesByList(3)} />
      </main>
    </div>
  )
}
