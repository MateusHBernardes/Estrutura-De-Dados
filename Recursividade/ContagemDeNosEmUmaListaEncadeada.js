//Contagem de Nós em uma Lista Encadeada:
//Implemente uma função recursiva que conte o número de nós em uma lista encadeada.
//Analise o desempenho do algoritmo em termos de complexidade de tempo e espaço.

class Node {
  constructor(valor) {
    this.valor = valor
    this.next = null
  }
}

function contarNos(no) {
  if (no === null) return 0
  return 1 + contarNos(no.next)
}

const n1 = new Node(10)
const n2 = new Node(20)
const n3 = new Node(30)

n1.next = n2
n2.next = n3

console.log(contarNos(n1))

