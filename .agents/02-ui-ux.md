# 🧠 02 - UI/UX

## Responsabilidade

Criar os componentes de interface que renderizam os exercícios, permitem entrada de parâmetros e exibem resultados.

## Input (o que ler)

- `data/types.ts` — Interface `Exercise`, `ParamDef`, `Example`
- `data/exercises.ts` — Dados dos exercícios
- `.agents/INDEX.md` — Para entender o fluxo

## Output (o que criar)

```
components/
├── ListSection.tsx
├── ExerciseCard.tsx
└── ParamInput.tsx
```

## Instruções

### 1. Criar `components/ParamInput.tsx`

**Client Component** (`"use client"`)

Renderiza um input dinâmico baseado no tipo do parâmetro:

| `ParamType` | Input |
|---|---|
| `number` | `<input type="number">` |
| `string` | `<input type="text">` |
| `boolean` | `<select>` com true/false |
| `number[]`, `string[]`, `object[]`, `object` | `<textarea>` com placeholder indicando JSON |

Props:
- `param: ParamDef`
- `value: unknown`
- `onChange: (value: unknown) => void`

Comportamento:
- Para tipos array/object, validar JSON enquanto digita (borda verde se válido, vermelha se inválido)
- Para `number`, converter string para número no onChange
- Placeholder com exemplo do tipo esperado

### 2. Criar `components/ExerciseCard.tsx`

**Client Component** (`"use client"`)

Renderiza um card completo de exercício:

- **Título** (h3)
- **Enunciado** (p)
- Lista de `ParamInput` para cada parâmetro
- Botão "Executar" que chama a `solutionFn` com os parâmetros atuais e exibe o resultado
- Seção "Exemplos" com botões que preenchem os inputs com os valores do exemplo
- Resultado renderizado abaixo:
  - Se for objeto/array: `<pre>` com JSON.stringify formatado
  - Se for string/number/boolean: texto direto

State interno:
- `params: Record<string, unknown>` — valores atuais dos inputs
- `result: unknown` — último resultado da execução
- `error: string | null` — erro se houver

### 3. Criar `components/ListSection.tsx`

**Pode ser Server Component** (sem `"use client"`)

Renderiza uma seção expansível (accordion) para uma lista de exercícios:

- Header com "Nível Fácil/Médio/Difícil" e contagem de exercícios
- Botão de expandir/recolher
- Lista de `ExerciseCard` quando expandido

Props:
- `title: string` — "Fácil", "Médio", "Difícil"
- `list: 1 | 2 | 3`
- `exercises: Exercise[]`

## Critérios de Sucesso

- `pnpm exec tsc --noEmit` passa sem erros
- Accordion funciona (expande/recolhe via estado React)
- Inputs renderizam conforme o tipo
- Botões de exemplo preenchem os inputs corretamente
- Resultado aparece após clique em "Executar"
- Layout responsivo (mobile-first)

## Conclusão

Informe ao usuário que o passo **02 - UI/UX** foi concluído e aguarde instruções para o próximo agente.
