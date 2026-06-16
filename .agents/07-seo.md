# 🧠 07 - SEO

## Responsabilidade

Otimizar metadados, semântica HTML, acessibilidade e informações de cabeçalho para mecanismos de busca.

## Input (o que ler)

- `app/layout.tsx` — Layout com metadados
- `app/page.tsx` — Página principal
- `components/ListSection.tsx` — Componente de seção
- `components/ExerciseCard.tsx` — Card de exercício
- `.agents/INDEX.md` — Fluxo geral

## Output (o que modificar)

- `app/layout.tsx` (MODIFICAR)
- `app/page.tsx` (MODIFICAR — se necessário)

## Instruções

### 1. Revisar `app/layout.tsx`

Adicionar metadados completos:

```ts
export const metadata: Metadata = {
  title: "Review: Map e Desestruturação de Arrays | Exercícios Interativos",
  description:
    "24 exercícios interativos sobre Map, Desestruturação de Arrays e operador Rest/Spread em JavaScript. Aprenda map, destructuring, spread, rest e muito mais.",
  keywords: [
    "map",
    "desestruturação",
    "arrays",
    "javascript",
    "exercícios",
    "programação",
    "rest operator",
    "spread",
    "react",
    "next.js",
  ],
  authors: [{ name: "map-destruturing-arrays-review" }],
  openGraph: {
    title: "Review: Map e Desestruturação de Arrays",
    description:
      "24 exercícios interativos sobre Map, Desestruturação de Arrays e operador Rest/Spread em JavaScript",
    type: "website",
  },
}
```

### 2. Semântica HTML

Verificar:
- `<header>` com `<h1>` para o título principal
- `<main>` para o conteúdo principal
- Seções com `<section>` (usar `<section>` no `ListSection`)
- Cada card de exercício com `<article>`
- Botões com `<button>` (não `<div>` clicável)
- Inputs com `<label>` associado

### 3. Acessibilidade

- `aria-expanded` no botão do accordion
- `aria-controls` ligando botão ao conteúdo
- `role="region"` nas seções expansíveis
- Labels nos inputs (usar o `label` do `ParamDef`)
- Mensagens de erro com `role="alert"`

### 4. Favicon

O favicon padrão (`app/favicon.ico`) existe e é suficiente por enquanto.

## Critérios de Sucesso

- Lighthouse SEO ≥ 90
- Lighthouse Accessibility ≥ 85
- HTML semântico (sem divs onde deveria ter section/article/header/main)
- Meta tags de Open Graph presentes

## Conclusão

Informe ao usuário que o passo **07 - SEO** foi concluído e aguarde instruções para o próximo agente.
