# 🧠 05 - Debug

## Responsabilidade

Executar as ferramentas de verificação do projeto, identificar e corrigir todos os erros de TypeScript, ESLint e build.

## Input (o que ler)

- Todos os arquivos do projeto (especialmente `data/`, `components/`, `lib/`, `app/`)
- `.agents/INDEX.md` — Para entender o fluxo

## Output (o que modificar)

Qualquer arquivo que apresente erro de type, lint ou build.

## Instruções

### 1. Rodar TypeScript Check

```bash
pnpm exec tsc --noEmit
```

Corrigir todos os erros de tipo:
- Imports incorretos
- Props mal tipadas
- `any` não intencionais
- Missing return types

### 2. Rodar ESLint

```bash
pnpm lint
```

Corrigir todos os erros e warnings:
- Regras do `eslint-config-next`
- Regras TypeScript
- Erros de formatação

### 3. Rodar Build (dry)

```bash
pnpm build
```

Corrigir erros de build:
- Módulos não encontrados
- Erros de Server/Client component boundary
- Import de hooks em Server Components (faltando `"use client"`)

### 4. Checklist de Erros Comuns

- [ ] Componente com `useState`/`useEffect` sem `"use client"`
- [ ] Import relativo errado (usar `@/` em vez de `../../`)
- [ ] Prop `key` faltando em listas do React
- [ ] Tipo `children` sem `ReactNode`
- [ ] Navegação com `<Link>` sem href
- [ ] Imagem sem atributo `alt`

## Critérios de Sucesso

- `pnpm exec tsc --noEmit` → 0 erros
- `pnpm lint` → 0 erros, 0 warnings
- `pnpm build` → sucesso

## Conclusão

Informe ao usuário que o passo **05 - Debug** foi concluído e aguarde instruções para o próximo agente.
