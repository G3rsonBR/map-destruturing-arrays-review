# map-destruturing-arrays-review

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
map-destruturing-arrays-review/
├── .agents/             # Instruções para IAs
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/          # Componentes React (ExerciseCard, ListSection, ParamInput, ThemeProvider, ThemeToggle)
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

---

> Para instruções detalhadas de cada etapa, veja `.agents/INDEX.md`.
