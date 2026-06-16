# 🧠 01 - Data Engineer

## Responsabilidade

Criar a camada de dados do projeto: tipagem TypeScript e arquivos de dados estruturados com todos os 24 exercícios.

## Input (o que ler)

- `.agents/INDEX.md` — Para entender o fluxo geral
- `listas/easy.md` — 8 exercícios do Nível Fácil
- `listas/normal.md` — 6 exercícios do Nível Médio
- `listas/hard.md` — 10 exercícios do Nível Difícil

## Output (o que criar)

```
data/
├── types.ts
├── list-easy.ts
├── list-normal.ts
├── list-hard.ts
└── exercises.ts
```

## Instruções

### 1. Criar `data/types.ts`

Definir as interfaces:

```ts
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
```

### 2. Criar `data/list-easy.ts`

Extrair os 8 exercícios do `listas/easy.md` e converter para o formato `Exercise[]`.

#### Regras de conversão

| No MD | No TS |
|---|---|
| `type: number[]` | `type: "number[]"` |
| `type: string[]` | `type: "string[]"` |
| `type: object` | `type: "object"` |
| `type: object[]` | `type: "object[]"` |
| String com aspas `"Ana"` na tabela | Valor sem aspas: `"Ana"` |
| Número `25` na tabela | Número: `25` |
| Boolean `true`/`false` na tabela | Boolean: `true`/`false` |
| Array `[1, 2, 3]` na tabela | Array literal: `[1, 2, 3]` |
| Objeto `{"a":1}` na tabela | Objeto literal: `{"a": 1}` |
| Parâmetro "Nenhum" | `params: []` |
| Matriz `[[1,2],[3,4]]` | `type: "object"` (input será textarea JSON) |

#### Regras para `id`, `list`, `title`, `question`

- `id` = `easy-{n}` (ex: `easy-1`, `easy-2`...)
- `list` = `1`
- `title` = conteúdo após `**Título:**`
- `question` = conteúdo após `**Enunciado:**`

#### Regras para `params`

Extrair os `name`, `type`, `label` dos itens após `**Parâmetros:**`:

- `name` = nome da variável (ex: `numbers`, `nomes`, `arr`)
- `type` = type convertido conforme tabela acima (ex: `"number[]"`, `"string[]"`, `"object"`)
- `label` = descrição (ex: `"Array de números que serão iterados"`)

Se for "Nenhum", `params: []`.

#### Regras para `solutionFn`

**IMPORTANTE**: Deve ser uma arrow function válida em JavaScript representada como **string**. Atenção aos casos abaixo:

**Caso A — Função simples com params diretos:**
```
MD: numbers (type: number[])
TS: solutionFn: "(numbers) => numbers.map(n => n * 2)"
```

**Caso B — Destructuring nos parâmetros (array):**
```
MD: arr (type: string[]) - Array contendo duas strings
TS: solutionFn: "([a, b]) => a + ' ' + b"
```
Outros exemplos com destructuring de array:
- Swap: `"([a, b]) => [b, a]"`
- Rest operator: `"([primeiro, ...resto]) => [primeiro, resto]"`

**Caso C — Destructuring nos parâmetros (objeto):**
```
MD: pessoa (type: object) - Objeto com propriedades nome e idade
TS: solutionFn: "({ nome }) => nome"
```
- Com valor padrão: `"({ nome = \"Visitante\" }) => nome"`
- Com alias: `"({ nome: n, idade: i }) => n + ' tem ' + i + ' anos'"`
- Com alias + map: `"(pessoas) => pessoas.map(({ nome: n, idade: i }) => n + ' (' + i + ' anos)')"`

**Caso D — Template literals com backticks:**
Dentro da string do TypeScript, use `\`` para representar template literals:
```
TS: solutionFn: "(numbers) => numbers.map((num, i) => \`Índice ${i}: Valor ${num}\`)"
```
Ou use concatenação para simplificar:
```
TS: solutionFn: "(numbers) => numbers.map((num, i) => 'Índice ' + i + ': Valor ' + num)"
```

**Caso E — Dois ou mais parâmetros independentes:**
```
MD: ids (type: number[]), nomes (type: string[])
TS: solutionFn: "(ids, nomes) => ids.map((id, i) => ({ id, nome: nomes[i] }))"
```

**Caso F — Computed property key:**
```
MD: obj (type: object), chave (type: string)
TS: solutionFn: "(obj, chave) => { const { [chave]: valor } = obj; return valor }"
```

**Caso G — Map com reduce dentro:**
```
MD: alunos (type: object[])
TS: solutionFn: "(alunos) => alunos.map(({ nome, notas }) => ({ nome, media: notas.reduce((a, b) => a + b, 0) / notas.length }))"
```

#### Regras para `examples`

- `label` = `"Exemplo 1"`, `"Exemplo 2"`, etc.
- `params` = array com os valores na mesma ordem dos `params` definidos

**Um parâmetro:**
```
Tabela: | [2, 5, 4, 8] | [4, 10, 8, 16] |
TS:     { label: "Exemplo 1", params: [[2, 5, 4, 8]] }
```

**Dois parâmetros:**
```
Tabela: | [1, 2] | ["Ana", "João"] | [{"id":1,"nome":"Ana"},{"id":2,"nome":"João"}] |
TS:     { label: "Exemplo 1", params: [[1, 2], ["Ana", "João"]] }
```

**Sem parâmetros (params: []):**
A tabela só tem coluna "Resultado". O `params` do `Example` também é `[]`.

**Strings na tabela vêm entre aspas** → no JS são strings sem aspas:
```
Tabela: | "Olá" | "Mundo" | "Olá Mundo" |
TS:     { label: "Exemplo 1", params: ["Olá", "Mundo"] }
```

### 3. Criar `data/list-normal.ts`

Mesmo processo do passo 2, para o `listas/normal.md`.
- `id` = `normal-{n}`
- `list` = `2`

### 4. Criar `data/list-hard.ts`

Mesmo processo do passo 2, para o `listas/hard.md`.
- `id` = `hard-{n}`
- `list` = `3`

### 5. Criar `data/exercises.ts`

Agregador que importa os 3 lists e exporta um array único:

```ts
import { exercises as easy } from "./list-easy"
import { exercises as normal } from "./list-normal"
import { exercises as hard } from "./list-hard"

export const exercises = [...easy, ...normal, ...hard]

export function getExercisesByList(list: 1 | 2 | 3) {
  return exercises.filter(e => e.list === list)
}
```

## Mapa de Casos Especiais por Questão

| Arquivo | Questão | Tipo de `solutionFn` |
|---|---|---|
| easy Q1, Q2, Q6 | `.map()` direto | `(numbers) => numbers.map(n => n * 2)` |
| easy Q3 | Destructuring array | `([a, b]) => a + ' ' + b` |
| easy Q4 | Destructuring swap | `([a, b]) => [b, a]` |
| easy Q5 | Destructuring objeto | `({ nome }) => nome` |
| easy Q7 | Destructuring + default | `({ nome = \"Visitante\" }) => nome` |
| easy Q8 | Rest operator | `([primeiro, ...resto]) => [primeiro, resto]` |
| normal Q1 | Destructuring alias | `({ nome: n, idade: i }) => ...` |
| normal Q2–Q6 | Map + combinações | Map com destructuring, spread, etc. |
| hard Q2 | Dois params | `(ids, nomes) => ...` |
| hard Q3 | Computed key | `(obj, chave) => { const { [chave]: v } = obj; return v }` |
| hard Q4 | Reduce dentro de map | `(alunos) => alunos.map(({nome, notas}) => ...)` |
| hard Q8 | type: "object" (matriz) | `(matriz) => matriz.map(linha => linha[0])` |

## Critérios de Sucesso

- `pnpm exec tsc --noEmit` passa sem erros
- Todos os `id`s são únicos
- `solutionFn` é uma arrow function válida que executa sem erros
- Os tipos dos parâmetros batem com os valores nos exemplos

## Conclusão

Informe ao usuário que o passo **01 - Data Engineer** foi concluído e aguarde instruções para o próximo agente.
