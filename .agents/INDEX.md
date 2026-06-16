# .agents — Índice Mestre

Ordem de execução dos agentes para implementação completa do projeto **map-destruturing-arrays-review**.

## Sequência

```
01 → [05 + 06] → ✅ COMMIT → 02 → [05 + 06] → ✅ COMMIT → 03 → [05 + 06] → ✅ COMMIT → 04 → [05 + 06] → ✅ COMMIT → 07 → ✅ COMMIT → 08 → ✅ COMMIT
```

## Dependências

| Passo | Agente | Depende de |
|---|---|---|
| 01 | data-engineer | Nenhuma |
| 02 | ui-ux | 01 (precisa dos tipos de dados) |
| 03 | build | 01 + 02 (precisa dos dados e componentes) |
| 04 | stylist | 03 (precisa da página montada) |
| 05 + 06 | debug + tester | (nunca sozinhos — sempre após outro agente) |
| 07 | seo | 04 (precisa da UI pronta) |
| 08 | docs | 07 (precisa do projeto finalizado) |

## Fluxo de Execução

1. Execute **01** (data-engineer) → PARE
2. Execute **05 + 06** (debug + tester) em paralelo → PARE
3. Corrija se necessário (volte ao passo 1)
4. Se aprovado → faça **commit** no git
5. Execute **02** (ui-ux) → PARE
6. Execute **05 + 06** (debug + tester) → PARE
7. Corrija se necessário (volte ao passo 5)
8. Se aprovado → faça **commit**
9. Execute **03** (build) → PARE
10. Execute **05 + 06** (debug + tester) → PARE
11. Corrija se necessário (volte ao passo 9)
12. Se aprovado → faça **commit**
13. Execute **04** (stylist) → PARE
14. Execute **05 + 06** (debug + tester) → PARE
15. Corrija se necessário (volte ao passo 13)
16. Se aprovado → faça **commit**
17. Execute **07** (seo) → PARE
18. Corrija se necessário (volte ao passo 17)
19. Se aprovado → faça **commit**
20. Execute **08** (docs) → PARE
21. Corrija se necessário (volte ao passo 20)
22. Se aprovado → faça **commit**

## Inputs Compartilhados

- `listas/easy.md` — Lista 1 (Nível Fácil — 8 exercícios)
- `listas/normal.md` — Lista 2 (Nível Médio — 6 exercícios)
- `listas/hard.md` — Lista 3 (Nível Difícil — 10 exercícios)
- `data/types.ts` — Interface compartilhada (criado pelo 01)
