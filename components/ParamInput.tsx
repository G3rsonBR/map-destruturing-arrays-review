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
      ? "border-gray-300"
      : isValid
        ? "border-green-500"
        : "border-red-500"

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
      <label className="block text-sm font-medium mb-1">{param.label}</label>
      <textarea
        className={`w-full border rounded p-2 font-mono text-sm ${borderColor}`}
        placeholder={`Insira um JSON válido (ex: ${JSON_EXAMPLES[param.type]})`}
        rows={3}
        value={displayValue}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={handleBlur}
      />
      {!isValid && displayValue.trim() !== "" && (
        <p className="text-red-500 text-xs mt-1">JSON inválido</p>
      )}
    </div>
  )
}

export default function ParamInput({ param, value, onChange }: ParamInputProps) {
  if (JSON_TYPES.has(param.type)) {
    return <JsonInput param={param} value={value} onChange={onChange} />
  }

  switch (param.type) {
    case "number":
      return (
        <div>
          <label className="block text-sm font-medium mb-1">{param.label}</label>
          <input
            type="number"
            className="w-full border border-gray-300 rounded p-2"
            value={value != null ? String(value) : ""}
            onChange={(e) =>
              onChange(e.target.value === "" ? undefined : Number(e.target.value))
            }
          />
        </div>
      )
    case "string":
      return (
        <div>
          <label className="block text-sm font-medium mb-1">{param.label}</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded p-2"
            value={value != null ? String(value) : ""}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      )
    case "boolean":
      return (
        <div>
          <label className="block text-sm font-medium mb-1">{param.label}</label>
          <select
            className="w-full border border-gray-300 rounded p-2"
            value={String(value ?? false)}
            onChange={(e) => onChange(e.target.value === "true")}
          >
            <option value="true">true</option>
            <option value="false">false</option>
          </select>
        </div>
      )
    default:
      return null
  }
}
