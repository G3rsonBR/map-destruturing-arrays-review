# 🧠 06 - Tester

## Responsabilidade

Validar que o projeto funciona corretamente: execução dos exercícios, comportamento dos componentes e experiência do usuário.

## Input (o que ler)

- `data/types.ts` — Estrutura dos dados
- `data/list-*.ts` — Dados de cada lista (prestar atenção nas solutionFn)
- `components/ExerciseCard.tsx` — Lógica de execução
- `lib/execute.ts` — Função de execução
- `app/page.tsx` — Página principal

## Output (o que modificar)

Arquivos com bugs identificados.

## Instruções

### 1. Validar Execução de Cada Exercício

Para cada um dos 24 exercícios, verificar:

- A `solutionFn` é uma arrow function válida?
- Ela aceita os parâmetros definidos em `params`?
- Os exemplos produzem o resultado esperado?

**Como testar**: criar um script de verificação mental ou usar o console do navegador para executar:

```js
const fn = new Function('return ' + solutionFn)()
fn(...exemplo.params) // deve ser === exemplo.resultadoEsperado
```

### 2. Verificar Casos de Borda

- Parâmetro vazio (`""`)
- Array vazio (`[]`)
- Número zero (`0`)
- Boolean `false`
- Undefined/null (tipos que aceitam)

### 3. Testar Interatividade dos Componentes

Verificar manualmente:
- Accordion expande e recolhe
- Inputs aceitam digitação
- Botões de exemplo preenchem os inputs
- Botão "Executar" mostra resultado
- Trocar de exemplo atualiza os inputs
- Erro de JSON inválido mostra feedback visual

### 4. Testar Responsividade

Verificar em 3 tamanhos:
- Mobile (375px): accordion e cards ocupam largura total
- Tablet (768px): layout confortável
- Desktop (1024px+): conteúdo centralizado no `max-w-3xl`

### 5. Relatório de Erros

Se encontrar erros, documentar:

```
## [ID do Exercício] - Descrição do erro
- O que acontece: ...
- O que deveria acontecer: ...
- Causa provável: ...
```

## Critérios de Sucesso

- Todos os 24 exercícios executam sem erro
- Resultados dos exemplos batem com o esperado
- Componentes interativos funcionam sem crash
- Layout responsivo em mobile, tablet e desktop

## Conclusão

Informe ao usuário que o passo **06 - Tester** foi concluído.
- Se houver erros, relate-os e indique qual agente precisa ser corrigido.
- Se tudo ok, aguarde instruções para o próximo agente.
