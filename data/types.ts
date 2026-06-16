export type ParamType = 'number' | 'string' | 'boolean' | 'number[]' | 'string[]' | 'object[]' | 'object'

export interface ParamDef {
  name: string
  type: ParamType
  label: string
}

export interface Example {
  label: string
  params: unknown[]
}

export interface Exercise {
  id: string
  list: 1 | 2 | 3
  title: string
  question: string
  solutionFn: string
  params: ParamDef[]
  examples: Example[]
}
