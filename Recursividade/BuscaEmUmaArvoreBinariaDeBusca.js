class Node {
  constructor(valor) {
    this.valor = valor
    this.left = null
    this.right = null
  }
}

function buscar(no, valor) {
  if (no === null) return false

  if (valor === no.valor) return true

  if (valor < no.valor) {
    return buscar(no.left, valor)
  } else {
    return buscar(no.right, valor)
  }
}

const raiz = new Node(10)

raiz.left = new Node(5)
raiz.right = new Node(15)

raiz.left.left = new Node(3)
raiz.left.right = new Node(7)

console.log(buscar(raiz, 7)) // true
console.log(buscar(raiz, 20)) // false