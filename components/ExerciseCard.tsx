"use client"

import { useState, useCallback } from "react"
import type { Exercise } from "@/data/types"
import ParamInput from "./ParamInput"

interface ExerciseCardProps {
  exercise: Exercise
}

export default function ExerciseCard({ exercise }: ExerciseCardProps) {
  const [params, setParams] = useState<Record<string, unknown>>({})
  const [result, setResult] = useState<unknown>(null)
  const [error, setError] = useState<string | null>(null)

  const handleParamChange = useCallback((name: string, value: unknown) => {
    setParams((prev) => ({ ...prev, [name]: value }))
    setResult(null)
    setError(null)
  }, [])

  const handleExample = useCallback(
    (exampleParams: unknown[]) => {
      const newParams: Record<string, unknown> = {}
      exercise.params.forEach((p, i) => {
        newParams[p.name] = exampleParams[i]
      })
      setParams(newParams)
      setResult(null)
      setError(null)
    },
    [exercise.params],
  )

  const handleExecute = useCallback(() => {
    setResult(null)
    setError(null)
    try {
      const fn = new Function("return " + exercise.solutionFn)()
      const args = exercise.params.map((p) => params[p.name])
      const output = fn(...args)
      setResult(output)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro desconhecido")
    }
  }, [exercise.solutionFn, exercise.params, params])

  function renderResult(value: unknown) {
    if (value === null || value === undefined) return null
    if (typeof value === "object") {
      return (
        <pre className="bg-gray-100 p-3 rounded overflow-x-auto text-sm">
          {JSON.stringify(value, null, 2)}
        </pre>
      )
    }
    return <p className="text-sm">{String(value)}</p>
  }

  return (
    <div className="border border-gray-200 rounded-lg p-4 space-y-4">
      <h3 className="font-semibold text-lg">{exercise.title}</h3>
      <p className="text-gray-600 text-sm">{exercise.question}</p>

      <div className="space-y-3">
        {exercise.params.map((p) => (
          <ParamInput
            key={p.name}
            param={p}
            value={params[p.name]}
            onChange={(v) => handleParamChange(p.name, v)}
          />
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {exercise.examples.map((ex, i) => (
          <button
            key={i}
            onClick={() => handleExample(ex.params)}
            className="px-3 py-1 text-xs border border-blue-300 text-blue-700 rounded hover:bg-blue-50 transition-colors"
          >
            {ex.label}
          </button>
        ))}
      </div>

      <button
        onClick={handleExecute}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium transition-colors"
      >
        Executar
      </button>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded text-sm">
          {error}
        </div>
      )}

      {result !== null && result !== undefined && !error && (
        <div className="bg-green-50 border border-green-200 p-3 rounded">
          {renderResult(result)}
        </div>
      )}
    </div>
  )
}
