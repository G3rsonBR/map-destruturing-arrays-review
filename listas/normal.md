# Nível Médio (Aplicações Práticas e Sintaxe Avançada)
### Foco: Aplicar a desestruturação com alias, aninhamento e spread operator, combinando com `.map()` para transformação de dados.

# Questão 1:
**Título:** Renomeando Variáveis (Alias)
**Enunciado:** Dado um objeto contendo `nome` e `idade`, utilize a sintaxe de alias (dois pontos) na desestruturação para extrair a propriedade `nome` renomeando-a para `nomeCompleto` e `idade` para `anos`. Retorne uma string no formato `"{nomeCompleto} tem {anos} anos"`.
**Parâmetros:**
  - `pessoa` (type: object) - Objeto com propriedades nome e idade

**Exemplos:**
| pessoa | Resultado |
|---|---|
| {"nome":"Ana","idade":25} | "Ana tem 25 anos" |
| {"nome":"João","idade":30} | "João tem 30 anos" |
| {"nome":"Maria","idade":22} | "Maria tem 22 anos" |

# Questão 2:
**Título:** Template Strings no Map
**Enunciado:** Dado um array de objetos representando produtos (com `nome` e `preco`), utilize o método `.map()` em conjunto com Template Strings para gerar um novo array contendo frases no formato `"{nome} custa R${preco}"`.
**Parâmetros:**
  - `produtos` (type: object[]) - Array de objetos com propriedades nome e preco

**Exemplos:**
| produtos | Resultado |
|---|---|
| [{"nome":"Caneta","preco":1.5}] | ["Caneta custa R$1.5"] |
| [{"nome":"Caderno","preco":12},{"nome":"Lápis","preco":0.5}] | ["Caderno custa R$12", "Lápis custa R$0.5"] |
| [] | [] |

# Questão 3:
**Título:** Desestruturação nos Parâmetros da Função
**Enunciado:** Crie uma arrow function que recebe um objeto de usuário e, na própria assinatura dos parâmetros, desestruture para extrair `nome` e `email` diretamente. Retorne uma string no formato `"{nome} ({email})"`.
**Parâmetros:**
  - `usuario` (type: object) - Objeto com propriedades nome e email (pode conter outras propriedades extras)

**Exemplos:**
| usuario | Resultado |
|---|---|
| {"nome":"Ana","email":"ana@email.com","idade":25} | "Ana (ana@email.com)" |
| {"nome":"João","email":"joao@email.com"} | "João (joao@email.com)" |
| {"nome":"Maria","email":"maria@email.com","telefone":"9999"} | "Maria (maria@email.com)" |

# Questão 4:
**Título:** Desestruturação Aninhada
**Enunciado:** Dado um objeto que contém um objeto aninhado na propriedade `usuario` (com `nome` e `email`), utilize desestruturação profunda para extrair diretamente o `nome` do objeto interno.
**Parâmetros:**
  - `obj` (type: object) - Objeto com propriedade usuario contendo nome e email

**Exemplos:**
| obj | Resultado |
|---|---|
| {"usuario":{"nome":"Ana","email":"ana@email.com"}} | "Ana" |
| {"usuario":{"nome":"João","email":"joao@email.com"}} | "João" |
| {"usuario":{"nome":"Maria","email":"maria@email.com"}} | "Maria" |

# Questão 5:
**Título:** Cálculo de Desconto e Spread Operator
**Enunciado:** Use `.map()` para iterar sobre um array de produtos. Para cada item, retorne um novo objeto utilizando o spread operator (`...`) para manter as propriedades originais, mas atualizando o `preco` com 10% de desconto (multiplicar por 0.9).
**Parâmetros:**
  - `produtos` (type: object[]) - Array de objetos com propriedades nome e preco

**Exemplos:**
| produtos | Resultado |
|---|---|
| [{"nome":"Caneta","preco":10}] | [{"nome":"Caneta","preco":9}] |
| [{"nome":"Caderno","preco":20},{"nome":"Lápis","preco":5}] | [{"nome":"Caderno","preco":18},{"nome":"Lápis","preco":4.5}] |
| [] | [] |

# Questão 6:
**Título:** Extração de API (Limpando dados)
**Enunciado:** Simule a limpeza de uma resposta de API. Dado um array de objetos de usuários com dados sensíveis, use `.map()` com desestruturação nos parâmetros para extrair apenas `id` e `nome`, descartando as demais propriedades.
**Parâmetros:**
  - `usuarios` (type: object[]) - Array de objetos com id, nome e outras propriedades (dados sensíveis)

**Exemplos:**
| usuarios | Resultado |
|---|---|
| [{"id":1,"nome":"Ana","senha":"123"}] | [{"id":1,"nome":"Ana"}] |
| [{"id":2,"nome":"João","cpf":"111.222.333-44"},{"id":3,"nome":"Maria","senha":"456"}] | [{"id":2,"nome":"João"},{"id":3,"nome":"Maria"}] |
| [] | [] |
