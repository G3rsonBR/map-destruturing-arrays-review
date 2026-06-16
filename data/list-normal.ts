import type { Exercise } from "./types"

export const exercises: Exercise[] = [
  {
    id: "normal-1",
    list: 2,
    title: "Renomeando Variáveis (Alias)",
    question:
      "Dado um objeto contendo nome e idade, utilize a sintaxe de alias (dois pontos) na desestruturação para extrair a propriedade nome renomeando-a para nomeCompleto e idade para anos. Retorne uma string no formato \"{nomeCompleto} tem {anos} anos\".",
    solutionFn:
      "({ nome: nomeCompleto, idade: anos }) => nomeCompleto + ' tem ' + anos + ' anos'",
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
      { label: "Exemplo 3", params: [{ nome: "Maria", idade: 22 }] },
    ],
  },
  {
    id: "normal-2",
    list: 2,
    title: "Template Strings no Map",
    question:
      "Dado um array de objetos representando produtos (com nome e preco), utilize o método .map() em conjunto com Template Strings para gerar um novo array contendo frases no formato \"{nome} custa R${preco}\".",
    solutionFn:
      "(produtos) => produtos.map(p => p.nome + ' custa R$' + p.preco)",
    params: [
      {
        name: "produtos",
        type: "object[]",
        label: "Array de objetos com propriedades nome e preco",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [[{ nome: "Caneta", preco: 1.5 }]],
      },
      {
        label: "Exemplo 2",
        params: [
          [
            { nome: "Caderno", preco: 12 },
            { nome: "Lápis", preco: 0.5 },
          ],
        ],
      },
      { label: "Exemplo 3", params: [[]] },
    ],
  },
  {
    id: "normal-3",
    list: 2,
    title: "Desestruturação nos Parâmetros da Função",
    question:
      "Crie uma arrow function que recebe um objeto de usuário e, na própria assinatura dos parâmetros, desestruture para extrair nome e email diretamente. Retorne uma string no formato \"{nome} ({email})\".",
    solutionFn: "({ nome, email }) => nome + ' (' + email + ')'",
    params: [
      {
        name: "usuario",
        type: "object",
        label:
          "Objeto com propriedades nome e email (pode conter outras propriedades extras)",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [{ nome: "Ana", email: "ana@email.com", idade: 25 }],
      },
      {
        label: "Exemplo 2",
        params: [{ nome: "João", email: "joao@email.com" }],
      },
      {
        label: "Exemplo 3",
        params: [
          { nome: "Maria", email: "maria@email.com", telefone: "9999" },
        ],
      },
    ],
  },
  {
    id: "normal-4",
    list: 2,
    title: "Desestruturação Aninhada",
    question:
      "Dado um objeto que contém um objeto aninhado na propriedade usuario (com nome e email), utilize desestruturação profunda para extrair diretamente o nome do objeto interno.",
    solutionFn: "({ usuario: { nome } }) => nome",
    params: [
      {
        name: "obj",
        type: "object",
        label: "Objeto com propriedade usuario contendo nome e email",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [{ usuario: { nome: "Ana", email: "ana@email.com" } }],
      },
      {
        label: "Exemplo 2",
        params: [{ usuario: { nome: "João", email: "joao@email.com" } }],
      },
      {
        label: "Exemplo 3",
        params: [{ usuario: { nome: "Maria", email: "maria@email.com" } }],
      },
    ],
  },
  {
    id: "normal-5",
    list: 2,
    title: "Cálculo de Desconto e Spread Operator",
    question:
      "Use .map() para iterar sobre um array de produtos. Para cada item, retorne um novo objeto utilizando o spread operator (...) para manter as propriedades originais, mas atualizando o preco com 10% de desconto (multiplicar por 0.9).",
    solutionFn:
      "(produtos) => produtos.map(p => ({ ...p, preco: p.preco * 0.9 }))",
    params: [
      {
        name: "produtos",
        type: "object[]",
        label: "Array de objetos com propriedades nome e preco",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [[{ nome: "Caneta", preco: 10 }]] },
      {
        label: "Exemplo 2",
        params: [
          [
            { nome: "Caderno", preco: 20 },
            { nome: "Lápis", preco: 5 },
          ],
        ],
      },
      { label: "Exemplo 3", params: [[]] },
    ],
  },
  {
    id: "normal-6",
    list: 2,
    title: "Extração de API (Limpando dados)",
    question:
      "Simule a limpeza de uma resposta de API. Dado um array de objetos de usuários com dados sensíveis, use .map() com desestruturação nos parâmetros para extrair apenas id e nome, descartando as demais propriedades.",
    solutionFn:
      "(usuarios) => usuarios.map(({ id, nome }) => ({ id, nome }))",
    params: [
      {
        name: "usuarios",
        type: "object[]",
        label:
          "Array de objetos com id, nome e outras propriedades (dados sensíveis)",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [[{ id: 1, nome: "Ana", senha: "123" }]],
      },
      {
        label: "Exemplo 2",
        params: [
          [
            { id: 2, nome: "João", cpf: "111.222.333-44" },
            { id: 3, nome: "Maria", senha: "456" },
          ],
        ],
      },
      { label: "Exemplo 3", params: [[]] },
    ],
  },
]
