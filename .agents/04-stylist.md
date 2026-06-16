# 🧠 04 - Stylist

## Responsabilidade

Polimento visual do projeto: ajustar `globals.css`, refinar layout responsivo, garantir consistência visual entre light/dark mode.

## Input (o que ler)

- `app/globals.css` — Estilos globais atuais
- `app/layout.tsx` — Layout da aplicação
- `app/page.tsx` — Página principal
- `components/ListSection.tsx` — Componente de accordion
- `components/ExerciseCard.tsx` — Card de exercício
- `components/ParamInput.tsx` — Inputs dinâmicos

## Output (o que modificar)

- `app/globals.css` (MODIFICAR)

## Instruções

### 1. Ajustar `app/globals.css`

Alterar o `body` para usar a variável da fonte Geist:

```css
body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
}
```

Manter o `@theme inline` e as variáveis de cor.

### 2. Garantir consistência visual

Verificar se todos os componentes usam Tailwind de forma consistente:
- Cards com `rounded-xl`, `border`, `shadow-sm`, `p-4`
- Inputs com `border`, `rounded-lg`, `p-2`, `w-full`
- Botões com estilos consistentes (primário para "Executar", secundário para exemplos)
- Accordion com transição suave e ícone de chevron

### 3. Responsividade

Garantir que:
- `max-w-3xl` mantém o conteúdo centralizado e legível
- Inputs ocupam 100% da largura em mobile
- Cards têm padding adequado em telas pequenas
- Tabelas de exemplos (se houver) são scrolláveis horizontalmente

### 4. Dark Mode

- Verificar que as classes `dark:` estão presentes onde necessário
- Garantir contraste adequado em ambos os temas

## Critérios de Sucesso

- Fonte Geist Sans aplicada corretamente (não mais Arial)
- Layout responsivo testado em 3 breakpoints (sm, md, lg)
- Dark mode funcional (segue preferência do sistema)
- Cards, inputs e botões visualmente consistentes
- `pnpm exec tsc --noEmit` passa

## Conclusão

Informe ao usuário que o passo **04 - Stylist** foi concluído e aguarde instruções para o próximo agente.
