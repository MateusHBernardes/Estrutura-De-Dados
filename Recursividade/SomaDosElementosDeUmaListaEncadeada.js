//Soma dos Elementos de uma Lista Encadeada:
//Crie uma função recursiva que percorra uma lista simplesmente encadeada e
//retorne a soma de todos os elementos da lista.

class Node {
  constructor(valor) {
    this.valor = valor
    this.next = null
  }
}

function somaLista(no) {
  if (no === null) return 0
  return no.valor + somaLista(no.next)
}

// criando a lista
const n1 = new Node(10)
const n2 = new Node(20)
const n3 = new Node(30)

n1.next = n2
n2.next = n3

console.log(somaLista(n1))