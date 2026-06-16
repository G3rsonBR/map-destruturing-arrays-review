# Nível Difícil (Lógica Avançada e OO)
### Foco: Manipulação de estado, transformações estruturais, combinação de arrays, desestruturação dinâmica e lógica orientada a objetos.

# Questão 1:
**Título:** HTML Generator
**Enunciado:** Use `.map()` para transformar um array de objetos `{texto, url}` em um array de strings contendo tags `<a>` HTML no formato `<a href="{url}">{texto}</a>`.
**Parâmetros:**
  - `links` (type: object[]) - Array de objetos com propriedades texto e url

**Exemplos:**
| links | Resultado |
|---|---|
| [{"texto":"Google","url":"https://google.com"}] | ["<a href=\"https://google.com\">Google</a>"] |
| [{"texto":"GitHub","url":"https://github.com"},{"texto":"MDN","url":"https://developer.mozilla.org"}] | ["<a href=\"https://github.com\">GitHub</a>", "<a href=\"https://developer.mozilla.org\">MDN</a>"] |

# Questão 2:
**Título:** Merge de Dados
**Enunciado:** Dados dois arrays — um de IDs (números) e outro de Nomes (strings) — use o índice do `.map()` para combiná-los em um único array de objetos `{id, nome}`.
**Parâmetros:**
  - `ids` (type: number[]) - Array de números de ID
  - `nomes` (type: string[]) - Array de nomes correspondentes

**Exemplos:**
| ids | nomes | Resultado |
|---|---|---|
| [1, 2] | ["Ana", "João"] | [{"id":1,"nome":"Ana"},{"id":2,"nome":"João"}] |
| [10] | ["Maria"] | [{"id":10,"nome":"Maria"}] |
| [] | [] | [] |

# Questão 3:
**Título:** Desestruturação Dinâmica
**Enunciado:** Dado um objeto e uma string com o nome de uma chave, utilize desestruturação com *computed property key* (`[chave]`) para extrair dinamicamente o valor correspondente do objeto.
**Parâmetros:**
  - `obj` (type: object) - Objeto com propriedades variadas
  - `chave` (type: string) - Nome da chave a ser extraída

**Exemplos:**
| obj | chave | Resultado |
|---|---|---|
| {"nome":"Ana","idade":25} | "nome" | "Ana" |
| {"nome":"Ana","idade":25} | "idade" | 25 |
| {"produto":"Caneta","preco":10} | "preco" | 10 |

# Questão 4:
**Título:** Sistema de Notas
**Enunciado:** Dado um array de objetos `{nome, notas}`, use `.map()` com desestruturação para retornar um novo array de objetos `{nome, media}`, onde `media` é a média aritmética das notas.
**Parâmetros:**
  - `alunos` (type: object[]) - Array de objetos com nome (string) e notas (number[])

**Exemplos:**
| alunos | Resultado |
|---|---|
| [{"nome":"Ana","notas":[8,9,10]}] | [{"nome":"Ana","media":9}] |
| [{"nome":"João","notas":[5,7,6]},{"nome":"Maria","notas":[10,9,8]}] | [{"nome":"João","media":6},{"nome":"Maria","media":9}] |

# Questão 5:
**Título:** Refatoração de Objeto
**Enunciado:** Dado um objeto com propriedades diversas, utilize desestruturação com o operador rest (`...`) para criar um novo objeto que contenha todas as propriedades originais **exceto** a chave `senha`.
**Parâmetros:**
  - `config` (type: object) - Objeto contendo uma propriedade senha e outras propriedades

**Exemplos:**
| config | Resultado |
|---|---|
| {"usuario":"admin","senha":"123","tema":"dark"} | {"usuario":"admin","tema":"dark"} |
| {"nome":"Ana","senha":"abc","email":"ana@email.com"} | {"nome":"Ana","email":"ana@email.com"} |
| {"usuario":"convidade"} | {"usuario":"convidade"} |

# Questão 6:
**Título:** Calculadora de Estoque
**Enunciado:** Use `.map()` para calcular o valor total de cada item (`preco * quantidade`) e retorne um novo objeto contendo as propriedades originais acrescidas da propriedade `totalItem`.
**Parâmetros:**
  - `estoque` (type: object[]) - Array de objetos com nome, preco e quantidade

**Exemplos:**
| estoque | Resultado |
|---|---|
| [{"nome":"Caneta","preco":2,"quantidade":5}] | [{"nome":"Caneta","preco":2,"quantidade":5,"totalItem":10}] |
| [{"nome":"Caderno","preco":15,"quantidade":3},{"nome":"Lápis","preco":1,"quantidade":10}] | [{"nome":"Caderno","preco":15,"quantidade":3,"totalItem":45},{"nome":"Lápis","preco":1,"quantidade":10,"totalItem":10}] |

# Questão 7:
**Título:** Desestruturação com Alias e Map
**Enunciado:** Ao mapear um array de objetos `{nome, idade}`, desestruture cada item no parâmetro do `.map()` renomeando `nome` para `n` e `idade` para `i` (alias). Retorne um array de strings no formato `"{n} ({i} anos)"`.
**Parâmetros:**
  - `pessoas` (type: object[]) - Array de objetos com nome e idade

**Exemplos:**
| pessoas | Resultado |
|---|---|
| [{"nome":"Ana","idade":25}] | ["Ana (25 anos)"] |
| [{"nome":"João","idade":30},{"nome":"Maria","idade":22}] | ["João (30 anos)", "Maria (22 anos)"] |

# Questão 8:
**Título:** Extração de Coluna da Matriz
**Enunciado:** Dado um array de arrays (matriz), use `.map()` para extrair o primeiro elemento de cada sub-array (primeira coluna), retornando um novo array unidimensional.
**Parâmetros:**
  - `matriz` (type: object) - Array bidimensional de números

**Exemplos:**
| matriz | Resultado |
|---|---|
| [[1, 2], [3, 4]] | [1, 3] |
| [[10, 20, 30], [40, 50, 60]] | [10, 40] |
| [[5]] | [5] |

# Questão 9:
**Título:** Tratamento de Dados Incompletos
**Enunciado:** Dado um array de objetos de usuários que podem ou não conter `telefone`, use `.map()` com desestruturação e valor padrão para garantir que, se o campo `telefone` não existir, ele seja definido como `"Não informado"`. Retorne um array de objetos `{nome, telefone}`.
**Parâmetros:**
  - `usuarios` (type: object[]) - Array de objetos com nome e telefone (opcional)

**Exemplos:**
| usuarios | Resultado |
|---|---|
| [{"nome":"Ana","telefone":"9999"}] | [{"nome":"Ana","telefone":"9999"}] |
| [{"nome":"João"}] | [{"nome":"João","telefone":"Não informado"}] |
| [{"nome":"Maria","telefone":"8888"},{"nome":"Pedro"}] | [{"nome":"Maria","telefone":"8888"},{"nome":"Pedro","telefone":"Não informado"}] |

# Questão 10:
**Título:** Agregador de Classes
**Enunciado:** Dado um array de objetos de usuários com `nome` e `email`, utilize `.map()` com desestruturação nos parâmetros para retornar um array de strings no formato `"Nome: {nome}, Email: {email}"`.
**Parâmetros:**
  - `usuarios` (type: object[]) - Array de objetos com nome e email

**Exemplos:**
| usuarios | Resultado |
|---|---|
| [{"nome":"Ana","email":"ana@email.com"}] | ["Nome: Ana, Email: ana@email.com"] |
| [{"nome":"João","email":"joao@email.com"},{"nome":"Maria","email":"maria@email.com"}] | ["Nome: João, Email: joao@email.com", "Nome: Maria, Email: maria@email.com"] |
