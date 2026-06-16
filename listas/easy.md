# Nível Fácil (Fundamentos de Map e Desestruturação)
### Foco: Aplicar o método `.map()` em arrays e utilizar a sintaxe de desestruturação (arrays e objetos) para extrair e manipular dados.

# Questão 1:
**Título:** Dobrar Valores
**Enunciado:** Use o método `.map()` em um array de números para retornar um novo array contendo o valor de cada elemento multiplicado por dois.
**Parâmetros:**
  - `numbers` (type: number[]) - Array de números que serão iterados

**Exemplos:**
| numbers | Resultado |
|---|---|
| [2, 5, 4, 8] | [4, 10, 8, 16] |
| [1, 3] | [2, 6] |
| [] | [] |
| [-1, 0, 10] | [-2, 0, 20] |

# Questão 2:
**Título:** Nomes Próprios (Capitalização)
**Enunciado:** Dado um array de strings com nomes em letras minúsculas, use o `.map()` em conjunto com métodos de manipulação de string para retornar um novo array com a primeira letra de cada nome em maiúscula.
**Parâmetros:**
  - `nomes` (type: string[]) - Array de nomes em letras minúsculas

**Exemplos:**
| nomes | Resultado |
|---|---|
| ["ana", "joão"] | ["Ana", "João"] |
| ["maria"] | ["Maria"] |
| [] | [] |

# Questão 3:
**Título:** Desestruturação de Array
**Enunciado:** A partir de um array contendo duas strings, utilize a sintaxe de desestruturação para extrair a primeira e a segunda posição e retorne uma string combinando ambas separadas por espaço.
**Parâmetros:**
  - `arr` (type: string[]) - Array contendo duas strings

**Exemplos:**
| arr | Resultado |
|---|---|
| ["Olá", "Mundo"] | "Olá Mundo" |
| ["foo", "bar"] | "foo bar" |
| ["a", "b"] | "a b" |

# Questão 4:
**Título:** Troca de Variáveis (Swap)
**Enunciado:** Receba um array com dois números e, utilizando desestruturação de arrays, retorne um novo array com os valores invertidos (troca de posições).
**Parâmetros:**
  - `arr` (type: number[]) - Array contendo dois números

**Exemplos:**
| arr | Resultado |
|---|---|
| [3, 7] | [7, 3] |
| [1, 2] | [2, 1] |
| [5, 5] | [5, 5] |

# Questão 5:
**Título:** Objeto Pessoa
**Enunciado:** Dado um objeto contendo as propriedades `nome` e `idade`, utilize a desestruturação de objetos para extrair apenas o valor da propriedade `nome`.
**Parâmetros:**
  - `pessoa` (type: object) - Objeto com propriedades nome e idade

**Exemplos:**
| pessoa | Resultado |
|---|---|
| {"nome": "Ana", "idade": 25} | "Ana" |
| {"nome": "João", "idade": 30} | "João" |

# Questão 6:
**Título:** Map com Índice
**Enunciado:** Use o `.map()` para iterar sobre um array de itens. Utilize o segundo parâmetro do método (o índice) para retornar um novo array contendo strings no formato "Índice [X]: Valor [Y]".
**Parâmetros:**
  - `itens` (type: string[]) - Array de itens para serem iterados

**Exemplos:**
| itens | Resultado |
|---|---|
| ["a", "b"] | ["Índice 0: Valor a", "Índice 1: Valor b"] |
| ["x"] | ["Índice 0: Valor x"] |
| [] | [] |

# Questão 7:
**Título:** Desestruturação com Valor Padrão
**Enunciado:** Extraia a propriedade `nome` de um objeto utilizando desestruturação com valor padrão, garantindo que a variável resultante receba "Visitante" caso a propriedade não exista no objeto.
**Parâmetros:**
  - `obj` (type: object) - Objeto que pode ou não conter a propriedade nome

**Exemplos:**
| obj | Resultado |
|---|---|
| {} | "Visitante" |
| {"nome": "Ana"} | "Ana" |
| {"idade": 30} | "Visitante" |

# Questão 8:
**Título:** Rest Operator
**Enunciado:** A partir de um array de números, aplique a desestruturação para armazenar o primeiro item em uma variável isolada e use o operador rest (`...`) para agrupar todos os itens restantes em um novo array. Retorne um array onde o primeiro elemento é o número inicial e o segundo elemento é o array com o restante.
**Parâmetros:**
  - `numbers` (type: number[]) - Array de números

**Exemplos:**
| numbers | Resultado |
|---|---|
| [1, 2, 3, 4] | [1, [2, 3, 4]] |
| [5] | [5, []] |
| [10, 20] | [10, [20]] |
