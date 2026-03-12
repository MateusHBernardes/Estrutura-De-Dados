//Lista Duplamente Encadeada:
// Implemente uma lista duplamente encadeada com as operações de inserir no
//início e remover do final da lista.
// Crie uma função que percorra a lista em ambas as direções, imprimindo os
//valores dos nós.

class Node {
  constructor(valor) {
    this.valor = valor
    this.next = null
    this.prev = null
  }
}

class ListaDupla {
  constructor() {
    this.head = null
    this.tail = null
  }

  inserirInicio(valor) {
    const novo = new Node(valor)

    if (!this.head) {
      this.head = this.tail = novo
      return
    }

    novo.next = this.head
    this.head.prev = novo
    this.head = novo
  }

  removerFinal() {
    if (!this.tail) return null

    const removido = this.tail

    if (this.head === this.tail) {
      this.head = this.tail = null
    } else {
      this.tail = this.tail.prev
      this.tail.next = null
    }

    return removido.valor
  }

  frente() {
    let atual = this.head
    while (atual) {
      console.log(atual.valor)
      atual = atual.next
    }
  }

  tras() {
    let atual = this.tail
    while (atual) {
      console.log(atual.valor)
      atual = atual.prev
    }
  }
}

const lista = new ListaDupla()

lista.inserirInicio(1)
lista.inserirInicio(2)
lista.inserirInicio(3)

console.log("Frente:")
lista.frente()

console.log("Trás:")
lista.tras()

console.log("Removido:", lista.removerFinal())

lista.frente()