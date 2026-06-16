import type { Exercise } from "./types"

export const exercises: Exercise[] = [
  {
    id: "easy-1",
    list: 1,
    title: "Dobrar Valores",
    question:
      "Use o método .map() em um array de números para retornar um novo array contendo o valor de cada elemento multiplicado por dois.",
    solutionFn: "(numbers) => numbers.map(n => n * 2)",
    params: [
      {
        name: "numbers",
        type: "number[]",
        label: "Array de números que serão iterados",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [[2, 5, 4, 8]] },
      { label: "Exemplo 2", params: [[1, 3]] },
      { label: "Exemplo 3", params: [[]] },
      { label: "Exemplo 4", params: [[-1, 0, 10]] },
    ],
  },
  {
    id: "easy-2",
    list: 1,
    title: "Nomes Próprios (Capitalização)",
    question:
      "Dado um array de strings com nomes em letras minúsculas, use o .map() em conjunto com métodos de manipulação de string para retornar um novo array com a primeira letra de cada nome em maiúscula.",
    solutionFn:
      "(nomes) => nomes.map(nome => nome.charAt(0).toUpperCase() + nome.slice(1))",
    params: [
      {
        name: "nomes",
        type: "string[]",
        label: "Array de nomes em letras minúsculas",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [["ana", "joão"]] },
      { label: "Exemplo 2", params: [["maria"]] },
      { label: "Exemplo 3", params: [[]] },
    ],
  },
  {
    id: "easy-3",
    list: 1,
    title: "Desestruturação de Array",
    question:
      "A partir de um array contendo duas strings, utilize a sintaxe de desestruturação para extrair a primeira e a segunda posição e retorne uma string combinando ambas separadas por espaço.",
    solutionFn: "([a, b]) => a + ' ' + b",
    params: [
      {
        name: "arr",
        type: "string[]",
        label: "Array contendo duas strings",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [["Olá", "Mundo"]] },
      { label: "Exemplo 2", params: [["foo", "bar"]] },
      { label: "Exemplo 3", params: [["a", "b"]] },
    ],
  },
  {
    id: "easy-4",
    list: 1,
    title: "Troca de Variáveis (Swap)",
    question:
      "Receba um array com dois números e, utilizando desestruturação de arrays, retorne um novo array com os valores invertidos (troca de posições).",
    solutionFn: "([a, b]) => [b, a]",
    params: [
      {
        name: "arr",
        type: "number[]",
        label: "Array contendo dois números",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [[3, 7]] },
      { label: "Exemplo 2", params: [[1, 2]] },
      { label: "Exemplo 3", params: [[5, 5]] },
    ],
  },
  {
    id: "easy-5",
    list: 1,
    title: "Objeto Pessoa",
    question:
      "Dado um objeto contendo as propriedades nome e idade, utilize a desestruturação de objetos para extrair apenas o valor da propriedade nome.",
    solutionFn: "({ nome }) => nome",
    params: [
      {
        name: "pessoa",
        type: "object",
        label: "Objeto com propriedades nome e idade",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [{ nome: "Ana", idade: 25 }] },
      { label: "Exemplo 2", params: [{ nome: "João", idade: 30 }] },
    ],
  },
  {
    id: "easy-6",
    list: 1,
    title: "Map com Índice",
    question:
      "Use o .map() para iterar sobre um array de itens. Utilize o segundo parâmetro do método (o índice) para retornar um novo array contendo strings no formato \"Índice [X]: Valor [Y]\".",
    solutionFn:
      "(itens) => itens.map((item, i) => 'Índice ' + i + ': Valor ' + item)",
    params: [
      {
        name: "itens",
        type: "string[]",
        label: "Array de itens para serem iterados",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [["a", "b"]] },
      { label: "Exemplo 2", params: [["x"]] },
      { label: "Exemplo 3", params: [[]] },
    ],
  },
  {
    id: "easy-7",
    list: 1,
    title: "Desestruturação com Valor Padrão",
    question:
      "Extraia a propriedade nome de um objeto utilizando desestruturação com valor padrão, garantindo que a variável resultante receba \"Visitante\" caso a propriedade não exista no objeto.",
    solutionFn: '({ nome = "Visitante" }) => nome',
    params: [
      {
        name: "obj",
        type: "object",
        label: "Objeto que pode ou não conter a propriedade nome",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [{}] },
      { label: "Exemplo 2", params: [{ nome: "Ana" }] },
      { label: "Exemplo 3", params: [{ idade: 30 }] },
    ],
  },
  {
    id: "easy-8",
    list: 1,
    title: "Rest Operator",
    question:
      "A partir de um array de números, aplique a desestruturação para armazenar o primeiro item em uma variável isolada e use o operador rest (...) para agrupar todos os itens restantes em um novo array. Retorne um array onde o primeiro elemento é o número inicial e o segundo elemento é o array com o restante.",
    solutionFn: "([primeiro, ...resto]) => [primeiro, resto]",
    params: [
      {
        name: "numbers",
        type: "number[]",
        label: "Array de números",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [[1, 2, 3, 4]] },
      { label: "Exemplo 2", params: [[5]] },
      { label: "Exemplo 3", params: [[10, 20]] },
    ],
  },
]
