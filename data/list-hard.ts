import type { Exercise } from "./types"

export const exercises: Exercise[] = [
  {
    id: "hard-1",
    list: 3,
    title: "HTML Generator",
    question:
      "Use .map() para transformar um array de objetos {texto, url} em um array de strings contendo tags <a> HTML no formato <a href=\"{url}\">{texto}</a>.",
    solutionFn:
      '(links) => links.map(l => \'<a href="\' + l.url + \'">\' + l.texto + \'</a>\')',
    params: [
      {
        name: "links",
        type: "object[]",
        label: "Array de objetos com propriedades texto e url",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [
          [{ texto: "Google", url: "https://google.com" }],
        ],
      },
      {
        label: "Exemplo 2",
        params: [
          [
            { texto: "GitHub", url: "https://github.com" },
            { texto: "MDN", url: "https://developer.mozilla.org" },
          ],
        ],
      },
    ],
  },
  {
    id: "hard-2",
    list: 3,
    title: "Merge de Dados",
    question:
      "Dados dois arrays — um de IDs (números) e outro de Nomes (strings) — use o índice do .map() para combiná-los em um único array de objetos {id, nome}.",
    solutionFn:
      "(ids, nomes) => ids.map((id, i) => ({ id, nome: nomes[i] }))",
    params: [
      {
        name: "ids",
        type: "number[]",
        label: "Array de números de ID",
      },
      {
        name: "nomes",
        type: "string[]",
        label: "Array de nomes correspondentes",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [
          [1, 2],
          ["Ana", "João"],
        ],
      },
      {
        label: "Exemplo 2",
        params: [[10], ["Maria"]],
      },
      { label: "Exemplo 3", params: [[], []] },
    ],
  },
  {
    id: "hard-3",
    list: 3,
    title: "Desestruturação Dinâmica",
    question:
      "Dado um objeto e uma string com o nome de uma chave, utilize desestruturação com computed property key ([chave]) para extrair dinamicamente o valor correspondente do objeto.",
    solutionFn:
      "(obj, chave) => { const { [chave]: valor } = obj; return valor }",
    params: [
      {
        name: "obj",
        type: "object",
        label: "Objeto com propriedades variadas",
      },
      {
        name: "chave",
        type: "string",
        label: "Nome da chave a ser extraída",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [{ nome: "Ana", idade: 25 }, "nome"],
      },
      {
        label: "Exemplo 2",
        params: [{ nome: "Ana", idade: 25 }, "idade"],
      },
      {
        label: "Exemplo 3",
        params: [{ produto: "Caneta", preco: 10 }, "preco"],
      },
    ],
  },
  {
    id: "hard-4",
    list: 3,
    title: "Sistema de Notas",
    question:
      "Dado um array de objetos {nome, notas}, use .map() com desestruturação para retornar um novo array de objetos {nome, media}, onde media é a média aritmética das notas.",
    solutionFn:
      "(alunos) => alunos.map(({ nome, notas }) => ({ nome, media: notas.reduce((a, b) => a + b, 0) / notas.length }))",
    params: [
      {
        name: "alunos",
        type: "object[]",
        label:
          "Array de objetos com nome (string) e notas (number[])",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [[{ nome: "Ana", notas: [8, 9, 10] }]],
      },
      {
        label: "Exemplo 2",
        params: [
          [
            { nome: "João", notas: [5, 7, 6] },
            { nome: "Maria", notas: [10, 9, 8] },
          ],
        ],
      },
    ],
  },
  {
    id: "hard-5",
    list: 3,
    title: "Refatoração de Objeto",
    question:
      "Dado um objeto com propriedades diversas, utilize desestruturação com o operador rest (...) para criar um novo objeto que contenha todas as propriedades originais exceto a chave senha.",
    solutionFn: "({ senha, ...resto }) => resto",
    params: [
      {
        name: "config",
        type: "object",
        label:
          "Objeto contendo uma propriedade senha e outras propriedades",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [
          { usuario: "admin", senha: "123", tema: "dark" },
        ],
      },
      {
        label: "Exemplo 2",
        params: [
          {
            nome: "Ana",
            senha: "abc",
            email: "ana@email.com",
          },
        ],
      },
      {
        label: "Exemplo 3",
        params: [{ usuario: "convidade" }],
      },
    ],
  },
  {
    id: "hard-6",
    list: 3,
    title: "Calculadora de Estoque",
    question:
      "Use .map() para calcular o valor total de cada item (preco * quantidade) e retorne um novo objeto contendo as propriedades originais acrescidas da propriedade totalItem.",
    solutionFn:
      "(estoque) => estoque.map(item => ({ ...item, totalItem: item.preco * item.quantidade }))",
    params: [
      {
        name: "estoque",
        type: "object[]",
        label:
          "Array de objetos com nome, preco e quantidade",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [
          [
            {
              nome: "Caneta",
              preco: 2,
              quantidade: 5,
            },
          ],
        ],
      },
      {
        label: "Exemplo 2",
        params: [
          [
            { nome: "Caderno", preco: 15, quantidade: 3 },
            { nome: "Lápis", preco: 1, quantidade: 10 },
          ],
        ],
      },
    ],
  },
  {
    id: "hard-7",
    list: 3,
    title: "Desestruturação com Alias e Map",
    question:
      "Ao mapear um array de objetos {nome, idade}, desestruture cada item no parâmetro do .map() renomeando nome para n e idade para i (alias). Retorne um array de strings no formato \"{n} ({i} anos)\".",
    solutionFn:
      "(pessoas) => pessoas.map(({ nome: n, idade: i }) => n + ' (' + i + ' anos)')",
    params: [
      {
        name: "pessoas",
        type: "object[]",
        label: "Array de objetos com nome e idade",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [[{ nome: "Ana", idade: 25 }]],
      },
      {
        label: "Exemplo 2",
        params: [
          [
            { nome: "João", idade: 30 },
            { nome: "Maria", idade: 22 },
          ],
        ],
      },
    ],
  },
  {
    id: "hard-8",
    list: 3,
    title: "Extração de Coluna da Matriz",
    question:
      "Dado um array de arrays (matriz), use .map() para extrair o primeiro elemento de cada sub-array (primeira coluna), retornando um novo array unidimensional.",
    solutionFn: "(matriz) => matriz.map(linha => linha[0])",
    params: [
      {
        name: "matriz",
        type: "object",
        label: "Array bidimensional de números",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [
          [
            [1, 2],
            [3, 4],
          ],
        ],
      },
      {
        label: "Exemplo 2",
        params: [
          [
            [10, 20, 30],
            [40, 50, 60],
          ],
        ],
      },
      {
        label: "Exemplo 3",
        params: [[[5]]],
      },
    ],
  },
  {
    id: "hard-9",
    list: 3,
    title: "Tratamento de Dados Incompletos",
    question:
      "Dado um array de objetos de usuários que podem ou não conter telefone, use .map() com desestruturação e valor padrão para garantir que, se o campo telefone não existir, ele seja definido como \"Não informado\". Retorne um array de objetos {nome, telefone}.",
    solutionFn:
      "(usuarios) => usuarios.map(({ nome, telefone = 'Não informado' }) => ({ nome, telefone }))",
    params: [
      {
        name: "usuarios",
        type: "object[]",
        label:
          "Array de objetos com nome e telefone (opcional)",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [
          [{ nome: "Ana", telefone: "9999" }],
        ],
      },
      {
        label: "Exemplo 2",
        params: [[{ nome: "João" }]],
      },
      {
        label: "Exemplo 3",
        params: [
          [
            { nome: "Maria", telefone: "8888" },
            { nome: "Pedro" },
          ],
        ],
      },
    ],
  },
  {
    id: "hard-10",
    list: 3,
    title: "Agregador de Classes",
    question:
      "Dado um array de objetos de usuários com nome e email, utilize .map() com desestruturação nos parâmetros para retornar um array de strings no formato \"Nome: {nome}, Email: {email}\".",
    solutionFn:
      "(usuarios) => usuarios.map(({ nome, email }) => 'Nome: ' + nome + ', Email: ' + email)",
    params: [
      {
        name: "usuarios",
        type: "object[]",
        label: "Array de objetos com nome e email",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [
          [
            {
              nome: "Ana",
              email: "ana@email.com",
            },
          ],
        ],
      },
      {
        label: "Exemplo 2",
        params: [
          [
            { nome: "João", email: "joao@email.com" },
            { nome: "Maria", email: "maria@email.com" },
          ],
        ],
      },
    ],
  },
]
