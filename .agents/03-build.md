# 🧠 03 - Build

## Responsabilidade

Criar o utilitário de execução segura das arrow functions e integrar tudo na página principal e layout.

## Input (o que ler)

- `data/types.ts` — Interface `Exercise`
- `data/exercises.ts` — Dados e `getExercisesByList`
- `components/ListSection.tsx` — Componente de seção
- `.agents/INDEX.md` — Fluxo geral

## Output (o que criar/modificar)

```
lib/
└── execute.ts       (CRIAR)
app/
├── layout.tsx       (MODIFICAR)
└── page.tsx         (REESCREVER)
```

## Instruções

### 1. Criar `lib/execute.ts`

Função que executa a arrow function de forma segura:

```ts
export function executeArrowFunction(fnString: string, params: unknown[]): unknown {
  const fn = new Function('return ' + fnString)()
  return fn(...params)
}
```

**Segurança**: como as functions vêm de fonte controlada (nossos dados), `new Function()` é aceitável. Não usar `eval`.

### 2. Modificar `app/layout.tsx`

Alterações:
- `title` no metadata: `"Review: Map e Desestruturação de Arrays | Exercícios Interativos"`
- `description` no metadata: `"24 exercícios interativos sobre Map, Desestruturação de Arrays e operador Rest/Spread em JavaScript"`
- `lang` no `<html>`: mudar de `"en"` para `"pt-BR"`

### 3. Reescrever `app/page.tsx`

Substituir o boilerplate por:

```tsx
import { getExercisesByList } from "@/data/exercises"
import ListSection from "@/components/ListSection"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="py-8 px-4 text-center">
        <h1 className="text-3xl font-bold">Review: Map e Desestruturação de Arrays</h1>
        <p className="text-zinc-500 mt-2">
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
```

## Critérios de Sucesso

- `pnpm dev` sobe sem erros
- Página exibe as 3 seções (Fácil, Médio, Difícil)
- Ao expandir, mostra os exercícios de cada lista
- Execução das functions retorna resultados corretos
- `pnpm exec tsc --noEmit` passa

## Conclusão

Informe ao usuário que o passo **03 - Build** foi concluído e aguarde instruções para o próximo agente.
