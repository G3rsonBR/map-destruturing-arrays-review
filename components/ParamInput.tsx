"use client"

import type { ParamDef } from "@/data/types"
import { useState } from "react"

interface ParamInputProps {
  param: ParamDef
  value: unknown
  onChange: (value: unknown) => void
}

const JSON_TYPES = new Set(["number[]", "string[]", "object[]", "object"])
const JSON_EXAMPLES: Record<string, string> = {
  "number[]": "[1, 2, 3]",
  "string[]": '["a", "b"]',
  "object[]": '[{"key": "value"}]',
  "object": '{"key": "value"}',
}

function JsonInput({ param, value, onChange }: ParamInputProps) {
  const inputId = `param-${param.name}`
  const [draft, setDraft] = useState<string | null>(null)
  const [serialized, setSerialized] = useState(() =>
    value !== undefined && value !== null ? JSON.stringify(value) : "",
  )

  const currentSerialized =
    value !== undefined && value !== null ? JSON.stringify(value) : ""

  if (currentSerialized !== serialized) {
    setSerialized(currentSerialized)
    setDraft(null)
  }

  const displayValue = draft !== null ? draft : currentSerialized

  const isValid =
    displayValue.trim() === "" ||
    (() => {
      try {
        JSON.parse(displayValue)
        return true
      } catch {
        return false
      }
    })()

  const borderColor =
    displayValue.trim() === ""
      ? "border-gray-300 dark:border-zinc-600"
      : isValid
        ? "border-green-500 dark:border-green-600"
        : "border-red-500 dark:border-red-600"

  function handleChange(raw: string) {
    setDraft(raw)
  }

  function handleBlur() {
    const text = displayValue
    if (text.trim() === "") {
      onChange(undefined)
    } else {
      try {
        onChange(JSON.parse(text))
      } catch {
        /* invalid JSON — don't sync */
      }
    }
    setDraft(null)
  }

  return (
    <div>
      <label htmlFor={inputId} className="block text-sm font-medium mb-1 dark:text-zinc-300">{param.label}</label>
      <textarea
        id={inputId}
        className={`w-full border rounded-lg p-2 font-mono text-sm dark:bg-zinc-800 dark:text-zinc-200 ${borderColor}`}
        placeholder={`Insira um JSON válido (ex: ${JSON_EXAMPLES[param.type]})`}
        rows={3}
        value={displayValue}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={handleBlur}
      />
      {!isValid && displayValue.trim() !== "" && (
        <p className="text-red-500 dark:text-red-400 text-xs mt-1">JSON inválido</p>
      )}
    </div>
  )
}

export default function ParamInput({ param, value, onChange }: ParamInputProps) {
  if (JSON_TYPES.has(param.type)) {
    return <JsonInput param={param} value={value} onChange={onChange} />
  }

  switch (param.type) {
    case "number": {
      const inputId = `param-${param.name}`
      return (
        <div>
          <label htmlFor={inputId} className="block text-sm font-medium mb-1 dark:text-zinc-300">{param.label}</label>
          <input
            id={inputId}
            type="number"
            className="w-full border border-gray-300 dark:border-zinc-600 rounded-lg p-2 dark:bg-zinc-800 dark:text-zinc-200"
            value={value != null ? String(value) : ""}
            onChange={(e) =>
              onChange(e.target.value === "" ? undefined : Number(e.target.value))
            }
          />
        </div>
      )
    }
    case "string": {
      const inputId = `param-${param.name}`
      return (
        <div>
          <label htmlFor={inputId} className="block text-sm font-medium mb-1 dark:text-zinc-300">{param.label}</label>
          <input
            id={inputId}
            type="text"
            className="w-full border border-gray-300 dark:border-zinc-600 rounded-lg p-2 dark:bg-zinc-800 dark:text-zinc-200"
            value={value != null ? String(value) : ""}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      )
    }
    case "boolean": {
      const inputId = `param-${param.name}`
      return (
        <div>
          <label htmlFor={inputId} className="block text-sm font-medium mb-1 dark:text-zinc-300">{param.label}</label>
          <select
            id={inputId}
            className="w-full border border-gray-300 dark:border-zinc-600 rounded-lg p-2 dark:bg-zinc-800 dark:text-zinc-200"
            value={String(value ?? false)}
            onChange={(e) => onChange(e.target.value === "true")}
          >
            <option value="true">true</option>
            <option value="false">false</option>
          </select>
        </div>
      )
    }
    default:
      return null
  }
}
