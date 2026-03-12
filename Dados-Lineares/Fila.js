//Fila (Queue):
//Crie uma fila e implemente as operações de enqueue e dequeue.
//Modifique o código para implementar uma fila circular.
// Desenvolva um programa que simule o atendimento de um banco utilizando
//uma fila simples.

class Queue {
  constructor() {
    this.items = []
  }

  enqueue(valor) {
    this.items.push(valor)
  }

  dequeue() {
    if (this.isEmpty()) {
      return null
    }
    return this.items.shift()
  }

  isEmpty() {
    return this.items.length === 0
  }

  print() {
    console.log(this.items)
  }
}

class CircularQueue {
  constructor(tamanho) {
    this.items = new Array(tamanho)
    this.tamanho = tamanho
    this.front = -1
    this.rear = -1
  }

  enqueue(valor) {
    if ((this.rear + 1) % this.tamanho === this.front) {
      console.log("Fila cheia")
      return
    }

    if (this.front === -1) {
      this.front = 0
    }

    this.rear = (this.rear + 1) % this.tamanho
    this.items[this.rear] = valor
  }

  dequeue() {
    if (this.front === -1) {
      console.log("Fila vazia")
      return null
    }

    const valor = this.items[this.front]

    if (this.front === this.rear) {
      this.front = this.rear = -1
    } else {
      this.front = (this.front + 1) % this.tamanho
    }

    return valor
  }

  print() {
    console.log(this.items)
  }
}

class Banco {
  constructor() {
    this.fila = new Queue()
  }

  chegarCliente(nome) {
    console.log(nome + " entrou na fila")
    this.fila.enqueue(nome)
  }

  atenderCliente() {
    const cliente = this.fila.dequeue()

    if (cliente) {
      console.log(cliente + " foi atendido")
    } else {
      console.log("Nenhum cliente na fila")
    }
  }
}

const banco = new Banco()

banco.chegarCliente("Ana")
banco.chegarCliente("Carlos")
banco.chegarCliente("Maria")

banco.atenderCliente()
banco.atenderCliente()
banco.atenderCliente()
banco.atenderCliente()