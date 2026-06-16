# 📦 Template Genérico — Plataforma Interativa de Exercícios

Este documento é o **blueprint completo** do projeto de revisão interativa, extraído do projeto `review-arrow-functions`. Use-o para iniciar **qualquer novo tópico de exercícios** com a mesma arquitetura.

---

## Como usar este template

### Se você é uma IA lendo este arquivo

Suas instruções estão no final (`## Instruções para a IA`). Siga exatamente a ordem, os placeholders e as regras de cada seção.

### Se você é um humano querendo começar um projeto novo

1. Copie este template como `TEMPLATE.md` na raiz do novo repositório
2. Defina os **placeholders**: `{{TOPIC}}`, `{{TOPIC_TITLE}}`, `{{EXERCISE_COUNT}}`, etc.
3. Crie os arquivos de enunciado em `listas/easy.md`, `listas/normal.md`, `listas/hard.md`
4. Execute cada agente na ordem indicada, passando este template como input
5. Ao final, delete este arquivo

---

## Stack

| Tech | Versão |
|---|---|
| Next.js | `16.2.9` (App Router) |
| React | `19.2.4` |
| TypeScript | `^5` (strict) |
| Tailwind CSS | `^4` |
| ESLint | `^9` (flat config, `eslint-config-next`) |
| pnpm | workspace config |

---

## Estrutura Final (genérica)

```
{{PROJECT_NAME}}/
├── .agents/                 # Instruções para IAs (copiar deste template)
│   ├── INDEX.md
│   ├── 01-data-engineer.md
│   ├── 02-ui-ux.md
│   ├── 03-build.md
│   ├── 04-stylist.md
│   ├── 05-debug.md
│   ├── 06-tester.md
│   ├── 07-seo.md
│   ├── 08-docs.md
│   └── 09-commits.md
├── app/
│   ├── globals.css
│   ├── layout.tsx           # Root layout com metadata + ThemeProvider
│   └── page.tsx             # Página principal (accordion)
├── components/              # Componentes React
│   ├── ThemeProvider.tsx
│   ├── ThemeToggle.tsx
│   ├── ListSection.tsx
│   ├── ExerciseCard.tsx
│   └── ParamInput.tsx
├── data/                    # Camada de dados
│   ├── types.ts
│   ├── list-easy.ts
│   ├── list-normal.ts
│   ├── list-hard.ts
│   └── exercises.ts
├── lib/                     # Utilitários
│   └── execute.ts
├── listas/                  # Enunciados originais em MD
│   ├── easy.md
│   ├── normal.md
│   └── hard.md
├── public/                  # Assets estáticos
│   └── favicon.svg          # </> favicon
├── .gitignore
├── AGENTS.md                # Stack + estrutura + comandos + convenções
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── pnpm-workspace.yaml
├── postcss.config.mjs
├── README.md
├── tsconfig.json
└── TEMPLATE.md              # Este arquivo (remover ao final)
```

---

## Arquitetura de Componentes

```
page.tsx
├── ThemeToggle            (botão sol/lua no header)
└── ListSection × 3       (Fácil, Médio, Difícil)
    └── ExerciseCard × N  (um por exercício)
        └── ParamInput    (input dinâmico por tipo de parâmetro)
```

- **ListSection**: accordion animado (opacity + translateY, 300ms). Controla `visible` + `animating` via `useEffect`.
- **ExerciseCard**: estado local `params`, `result`, `error`. Botão "Executar" → `new Function(solutionFn)(...params)`.
- **ParamInput**: renderiza `<input type="number">`, `<input type="text">`, `<select>` (boolean), ou `<textarea>` (JSON) conforme `ParamType`.

---

## Fluxo de Dados

```
listas/easy.md ──► data/list-easy.ts (Exercise[])
listas/normal.md ─► data/list-normal.ts (Exercise[])
listas/hard.md ──► data/list-hard.ts (Exercise[])
                        │
                        ▼
                  data/exercises.ts (agrega + exporta getExercisesByList)
                        │
                        ▼
                  app/page.tsx (importa, passa como prop para ListSection)
                        │
                        ▼
                  ExerciseCard (executa solutionFn com params do usuário)
```

---

## Decisões de Design (genéricas)

| Decisão | Motivo |
|---|---|
| Accordion com `opacity` + `translateY` (sem `max-h`) | Evita clipping e permite animação suave de abrir/fechar |
| `visible` + `animating` separados | Permite animar fade-out antes de remover do DOM (300ms) |
| Scroll sincronizado com `setTimeout(330)` nested | Fecha → 330ms → abre → `setTimeout(0)` → scrollIntoView. Espera animação completar. |
| `scrollIntoView` sem `behavior: "smooth"` | Evita enjoo; `scroll-mt-16` compensa header sticky |
| ThemeProvider com `mounted guard` | Elimina hydration mismatch (server/primeiro render = "dark", só muda após mount) |
| Tema salvo em `localStorage` | Persistência entre sessões; script inline no `<head>` evita flash |
| `new Function()` para execução | Seguro pois `solutionFn` vem de fonte controlada. Mais seguro que `eval` |
| Input number sem spinner (`-webkit-appearance: none`) | UI mais limpa e consistente entre navegadores |
| Validação JSON com borda verde/vermelha | Feedback visual imediato para tipos complexos |
| `overflow-x-auto` + `break-all` no resultado | Evita vazamento horizontal em resultados longos |
| `suppressHydrationWarning` no `<html>` | Necessário porque a class de tema é injetada via script inline |
| Sticky header com `backdrop-blur` | Navegação sempre visível; blur suaviza conteúdo atrás |

---

## File-by-File Breakdown

### Genéricos (copiar sem alterações)

| Arquivo | Papel | Precisa alterar? |
|---|---|---|
| `tsconfig.json` | Strict TS, path alias `@/*` | Não |
| `next.config.ts` | Next config vazia | Não |
| `eslint.config.mjs` | Flat config com core-web-vitals + TS | Não |
| `postcss.config.mjs` | Plugin `@tailwindcss/postcss` | Não |
| `pnpm-workspace.yaml` | Ignora builds desnecessárias | Não |
| `.gitignore` | Next.js + Node padrão | Não |
| `components/ThemeProvider.tsx` | Context de tema + mounted guard | Não |
| `components/ThemeToggle.tsx` | Botão sol/lua + aria-label | Não |
| `components/ListSection.tsx` | Accordion animado | Não |
| `components/ExerciseCard.tsx` | Card com execução | Não |
| `components/ParamInput.tsx` | Input dinâmico por tipo | Não |
| `lib/execute.ts` | `new Function` wrapper | Não |
| `data/types.ts` | Interfaces `Exercise`, `ParamDef`, `Example` | Não |
| `data/exercises.ts` | Agregador + `getExercisesByList` | Não |
| `app/globals.css` | Tailwind + `@custom-variant dark` + spinner hide | Não |
| `app/layout.tsx` | Root layout com Geist font, ThemeProvider, script inline | **Sim** — trocar `title`, `description`, `keywords`, `openGraph`, `lang` |
| `app/page.tsx` | Página com accordion, header, author | **Sim** — trocar `h1`, `subtitle`, nome do autor |
| `public/favicon.svg` | `</>` SVG | Opcional |
| `AGENTS.md` | Stack + estrutura + comandos + convenções | **Sim** — trocar nome do projeto |
| `README.md` | Overview do projeto | **Sim** — reescrever descrição |

### Específicos (criar do zero)

| Arquivo | Conteúdo |
|---|---|
| `listas/easy.md` | 10 exercícios nível fácil no formato padronizado |
| `listas/normal.md` | 10 exercícios nível médio |
| `listas/hard.md` | 10 exercícios nível difícil |
| `data/list-easy.ts` | Dados convertidos de `listas/easy.md` |
| `data/list-normal.ts` | Dados convertidos de `listas/normal.md` |
| `data/list-hard.ts` | Dados convertidos de `listas/hard.md` |

---

## Placeholders para substituir

| Placeholder | Onde aparece | Exemplo |
|---|---|---|
| `{{PROJECT_NAME}}` | Nome da pasta, `package.json#name`, `AGENTS.md` | `review-arrow-functions` |
| `{{TOPIC}}` | Em todos os textos descritivos | `Arrow Functions` |
| `{{TOPIC_TITLE}}` | Título grande na página, metadata | `Review: Arrow Functions` |
| `{{TOPIC_DESCRIPTION}}` | Subtítulo + description | `30 exercícios interativos sobre Arrow Functions em JavaScript` |
| `{{TOPIC_KEYWORDS}}` | metadata.keywords | `["arrow functions", "javascript", "exercícios", "programação", "ES6"]` |
| `{{EXERCISE_COUNT}}` | Total de exercícios (sempre 30) | `30` |
| `{{AUTHOR_NAME}}` | Nome no header sticky | `G3rsonBR` |
| `{{LANG}}` | Atributo lang do HTML | `pt-BR` |
| `{{FAVICON_PATH}}` | metadata.icons.icon | `/favicon.svg` |
| `{{DIFFICULTY_1}}` | Nome do primeiro nível | `Fácil` |
| `{{DIFFICULTY_2}}` | Nome do segundo nível | `Médio` |
| `{{DIFFICULTY_3}}` | Nome do terceiro nível | `Difícil` |
| `{{LIST_1_THEME}}` | Tema do nível 1 (ex: "Sintaxe e Conversão") | `Sintaxe e conversão de funções` |
| `{{LIST_2_THEME}}` | Tema do nível 2 | `Métodos de array (map, filter, reduce)` |
| `{{LIST_3_THEME}}` | Tema do nível 3 | `Desestruturação e lógica avançada` |

---

## Formato dos Enunciados (MD)

Cada arquivo em `listas/` segue este padrão:

```markdown
# Nível {{DIFFICULTY_N}} ({{THEME}})
### Foco: {{FOCUS_DESCRIPTION}}

# Questão 1:
**Título:** {{EXERCISE_TITLE}}
**Enunciado:** {{EXERCISE_DESCRIPTION}}
**Parâmetros:**
  - `{{param_name}}` (type: {{param_type}}) - {{param_description}}
  - `{{param_name2}}` (type: {{param_type2}}) - {{param_description2}}

**Exemplos:**
| {{param_name}} | {{param_name2}} | Resultado |
|---|---|---|
| {{value1}} | {{value2}} | {{result1}} |

# Questão 2:
...
```

### Casos especiais

- **Sem parâmetros**: escrever `**Parâmetros:** Nenhum` e tabela de exemplos com apenas coluna "Resultado"
- **Parâmetros booleanos**: usar `true`/`false` nos exemplos
- **Parâmetros array/object**: usar notação literal `[1, 2, 3]` ou `{"chave": "valor"}` nos exemplos
- **Parâmetros string**: valores entre aspas nos exemplos
- **Parâmetros number**: valores numéricos nos exemplos

---

## Formato dos Dados (TS)

Cada `data/list-{level}.ts` exporta `exercises: Exercise[]`:

```ts
import type { Exercise } from "./types"

export const exercises: Exercise[] = [
  {
    id: "{{level}}-1",      // easy-1, normal-1, hard-1
    list: {{N}},             // 1, 2, 3
    title: "{{Título}}",
    question: "{{Enunciado}}",
    solutionFn: "({{params}}) => {{expression}}",  // Arrow function válida
    params: [
      { name: "{{name}}", type: "{{ParamType}}", label: "{{descrição}}" },
    ],
    examples: [
      { label: "Exemplo 1", params: [{{val1}}, {{val2}}] },
    ],
  },
]
```

### Regras de conversão MD → TS

| No MD | No TS |
|---|---|
| String com aspas `"João"` | Valor sem aspas: `"João"` |
| Número `25` | Número: `25` |
| Boolean `true`/`false` | Boolean: `true`/`false` |
| Array literal `[1, 2, 3]` | Array: `[1, 2, 3]` |
| Objeto JSON `{"a": 1}` | Objeto: `{"a": 1}` |
| Parâmetro "Nenhum" | `params: []` |
| Tabela sem parâmetros (só resultado) | `params: []` no exemplo |

---

## Instruções para a IA

### Fase 0 — Preparação

1. Leia este `TEMPLATE.md` completo
2. Identifique os placeholders `{{...}}` e seus valores para este projeto
3. Copie `package.json` de um projeto Next.js 16 + React 19 + Tailwind 4 limpo
4. Atualize `package.json#name` com `{{PROJECT_NAME}}`

### Fase 1 — Agente 01 (Data Engineer)

**Input**: `listas/easy.md`, `listas/normal.md`, `listas/hard.md`  
**Output**: `data/types.ts`, `data/list-easy.ts`, `data/list-normal.ts`, `data/list-hard.ts`, `data/exercises.ts`

**Instruções**:

1. Crie `data/types.ts` com as interfaces abaixo (copiar literalmente):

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

2. Converta `listas/easy.md` → `data/list-easy.ts`
   - `id` = `easy-{n}`
   - `list` = `1`
   - `solutionFn` deve ser arrow function válida com os MESMOS nomes de parâmetros
   - Strings nos exemplos: remover aspas
   - Arrays/objetos nos exemplos: converter para literais TS

3. Mesmo processo para `normal.md` → `data/list-normal.ts` (`id`: `normal-{n}`, `list`: `2`)

4. Mesmo processo para `hard.md` → `data/list-hard.ts` (`id`: `hard-{n}`, `list`: `3`)

5. Crie `data/exercises.ts`:

```ts
import { exercises as easy } from "./list-easy"
import { exercises as normal } from "./list-normal"
import { exercises as hard } from "./list-hard"

export const exercises = [...easy, ...normal, ...hard]

export function getExercisesByList(list: 1 | 2 | 3) {
  return exercises.filter(e => e.list === list)
}
```

**Verificação**: `pnpm exec tsc --noEmit` passa sem erros.

### Fase 2 — Agente 02 (UI/UX)

**Input**: `data/types.ts`, `data/exercises.ts`  
**Output**: `components/ParamInput.tsx`, `components/ExerciseCard.tsx`, `components/ListSection.tsx`

**Instruções**: Copiar os 3 componentes do projeto `review-arrow-functions` (eles são 100% genéricos — não dependem do tópico). Os arquivos estão em:

- `components/ParamInput.tsx` — Input dinâmico por tipo; JSON validation; number sem spinner
- `components/ExerciseCard.tsx` — Card com params, execução, resultado, exemplos
- `components/ListSection.tsx` — Accordion animado (opacity + translateY, 300ms)

**Verificação**: `pnpm exec tsc --noEmit` passa sem erros.

### Fase 3 — Agente 03 (Build)

**Input**: `data/types.ts`, `data/exercises.ts`, `components/ListSection.tsx`  
**Output**: `lib/execute.ts`, `app/layout.tsx` (modificar), `app/page.tsx` (reescrever), `components/ThemeProvider.tsx`, `components/ThemeToggle.tsx`, `app/globals.css`

**Instruções**:

1. Crie `lib/execute.ts`:

```ts
export function executeArrowFunction(fnString: string, params: unknown[]): unknown {
  const fn = new Function('return ' + fnString)()
  return fn(...params)
}
```

2. Copie `components/ThemeProvider.tsx` (genérico) e `components/ThemeToggle.tsx` (genérico)

3. Copie `app/globals.css`:

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@layer utilities {
  input[type="number"]::-webkit-inner-spin-button,
  input[type="number"]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  input[type="number"] {
    -moz-appearance: textfield;
  }
}
```

4. Escreva `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "{{TOPIC_TITLE}} | Exercícios Interativos",
  description: "{{TOPIC_DESCRIPTION}}",
  keywords: {{TOPIC_KEYWORDS}},
  icons: {
    icon: "{{FAVICON_PATH}}",
  },
  openGraph: {
    title: "{{TOPIC_TITLE}}",
    description: "{{TOPIC_DESCRIPTION}}",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="{{LANG}}"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem("theme");if(!t||t!=="dark"&&t!=="light")t="dark";document.documentElement.className+=" "+t}catch(e){}})()`
        }} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
```

5. Escreva `app/page.tsx`:

```tsx
"use client"

import { useState } from "react"
import { getExercisesByList } from "@/data/exercises"
import ListSection from "@/components/ListSection"
import ThemeToggle from "@/components/ThemeToggle"

export default function Home() {
  const [openList, setOpenList] = useState<string | null>(null)

  function handleToggle(title: string) {
    if (openList === title) {
      setOpenList(null)
    } else {
      setOpenList(null)
      setTimeout(() => {
        setOpenList(title)
        setTimeout(() => {
          const el = document.getElementById(`section-${title.toLowerCase()}`)
          el?.scrollIntoView({ block: "start" })
        }, 0)
      }, 330)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto flex items-center justify-between px-4 py-3">
          <span className="text-md font-medium text-zinc-700 dark:text-zinc-200">
            {{AUTHOR_NAME}}
          </span>
          <ThemeToggle />
        </div>
      </header>
      <header className="py-8 px-4 text-center">
        <h1 className="text-3xl font-bold">{{TOPIC_TITLE}}</h1>
        <p className="text-zinc-500 mt-2">{{TOPIC_DESCRIPTION}}</p>
      </header>
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 pb-16 space-y-6">
        <ListSection
          title="{{DIFFICULTY_1}}"
          exercises={getExercisesByList(1)}
          isOpen={openList === "{{DIFFICULTY_1}}"}
          onToggle={handleToggle}
        />
        <ListSection
          title="{{DIFFICULTY_2}}"
          exercises={getExercisesByList(2)}
          isOpen={openList === "{{DIFFICULTY_2}}"}
          onToggle={handleToggle}
        />
        <ListSection
          title="{{DIFFICULTY_3}}"
          exercises={getExercisesByList(3)}
          isOpen={openList === "{{DIFFICULTY_3}}"}
          onToggle={handleToggle}
        />
      </main>
    </div>
  )
}
```

6. Crie `public/favicon.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="20" fill="#18181b"/>
  <path d="M35 30 L18 50 L35 70" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="55" y1="30" x2="45" y2="70" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  <path d="M65 30 L82 50 L65 70" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

**Verificação**: `pnpm dev` sobe, página exibe 3 seções, accordion funciona, execução retorna resultados.

### Fase 4 — Agente 04 (Stylist)

Sem alterações necessárias — o design já é Tailwind puro e responsivo. Verificar apenas:
- Contraste em dark/light mode
- Espaçamentos consistentes
- Responsivo em mobile (320px+)

**Verificação**: inspeção visual nos 2 temas e 3 tamanhos de tela.

### Fase 5 — Debug + Tester (paralelo)

Verificar:
- `pnpm exec tsc --noEmit` passa
- `pnpm lint` passa
- `pnpm build` passa
- Todos os 30 exercícios executam sem erro
- Accordion abre/fecha suavemente
- ScrollIntoView leva ao topo do nível correto
- Tema persiste entre recargas
- Inputs number não mostram spinners
- Validação JSON funciona (borda verde/vermelha)

### Fase 6 — Agente 07 (SEO)

**Input**: `app/layout.tsx`  
**Ações**:
1. Verificar metadata (title, description, keywords, openGraph) — já devem estar configurados na Fase 3
2. Verificar `lang="{{LANG}}"` no `<html>`
3. Garantir `<title>` descritivo
4. Verificar aria-labels nos botões (ThemeToggle, accordion, exemplos)

**Verificação**: lighthouse SEO ≥ 90.

### Fase 7 — Agente 08 (Docs)

**Input**: `README.md`, `AGENTS.md`, `package.json`, estrutura completa  
**Ações**:

1. Escrever `README.md`:

```markdown
# {{TOPIC_TITLE}}

{{TOPIC_DESCRIPTION}}

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS 4
- pnpm

## Estrutura do Projeto

├── app/           # Páginas e layout
├── components/    # Componentes React
├── data/          # Tipos e dados dos {{EXERCISE_COUNT}} exercícios
├── lib/           # Utilitários
├── listas/        # Enunciados originais em Markdown
├── .agents/       # Instruções para IAs auxiliares
└── public/        # Assets estáticos

## Como Rodar

pnpm install
pnpm dev

## Comandos

| Comando | Descrição |
|---|---|
| pnpm dev | Dev server |
| pnpm build | Build de produção |
| pnpm start | Iniciar servidor |
| pnpm lint | Rodar ESLint |

## Níveis

- **{{DIFFICULTY_1}}** (10) — {{LIST_1_THEME}}
- **{{DIFFICULTY_2}}** (10) — {{LIST_2_THEME}}
- **{{DIFFICULTY_3}}** (10) — {{LIST_3_THEME}}
```

2. Escrever `AGENTS.md`:

```markdown
# {{PROJECT_NAME}}

## Stack

| Tech | Versão |
|---|---|
| Next.js | `16.2.9` (App Router) |
| React | `19.2.4` |
| TypeScript | `^5` |
| Tailwind CSS | `^4` |
| ESLint | `^9` (flat config) |
| pnpm | workspace config |

## Estrutura

```
{{PROJECT_NAME}}/
├── .agents/             # Instruções para IAs
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/          # Componentes React
├── data/                # Tipos e dados
├── lib/                 # Utilitários
├── listas/              # Enunciados em MD
├── public/              # Assets estáticos (SVGs)
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── pnpm-workspace.yaml
├── postcss.config.mjs
└── tsconfig.json
```

## Configurações Principais

- **TypeScript**: `strict: true`, target `ES2017`, path alias `@/*` → `./*`
- **Tailwind**: v4 com `@import "tailwindcss"` (sem `tailwind.config.js`)
- **Fontes**: Geist Sans + Geist Mono via `next/font/google`
- **ESLint**: Flat config com `eslint-config-next` (core-web-vitals + typescript)
- **PostCSS**: Plugin `@tailwindcss/postcss`

## Comandos

| Comando | Descrição |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm build` | Build de produção |
| `pnpm start` | Iniciar produção |
| `pnpm lint` | Rodar ESLint |

## Convenções

- Components em `app/` com `export default function`
- Arquivos de página/layout em `app/` (App Router)
- CSS via Tailwind utility classes
- TypeScript estrito
- Gerenciamento de pacotes com pnpm
- Usar `@/` para imports absolutos
```

### Fase 8 — Agente 09 (Commits)

**Input**: projeto completo  
**Ações**:

```bash
git init
git add .
git commit -m "feat: {{PROJECT_NAME}} - {{EXERCISE_COUNT}} exercícios interativos"
```

**Verificação**: `git log --oneline -3` mostra o commit.

---

## Fim

Após a Fase 8, delete este arquivo (`TEMPLATE.md`) e faça o commit final.
