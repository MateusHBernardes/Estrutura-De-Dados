//Pilha (Stack):
//Implemente uma pilha e adicione operações para verificar se a pilha está
//cheia ou vazia.
//Utilize uma pilha para verificar se uma expressão aritmética contém
//parênteses balanceados (exemplo: ((1+2) * (3/4))).

class Stack {
  constructor(max) {
    this.items = []
    this.max = max
  }

  push(valor) {
    if (this.isFull()) {
      console.log("Pilha cheia")
      return
    }
    this.items.push(valor)
  }

  pop() {
    if (this.isEmpty()) {
      console.log("Pilha vazia")
      return null
    }
    return this.items.pop()
  }

  isEmpty() {
    return this.items.length === 0
  }

  isFull() {
    return this.items.length === this.max
  }
}

function verificarParenteses(expressao) {
  const pilha = []

  for (let i = 0; i < expressao.length; i++) {
    const char = expressao[i]

    if (char === "(") {
      pilha.push(char)
    }

    if (char === ")") {
      if (pilha.length === 0) {
        return false
      }
      pilha.pop()
    }
  }

  return pilha.length === 0
}

const pilha = new Stack(3)

pilha.push(10)
pilha.push(20)
pilha.push(30)

console.log("Pilha cheia:", pilha.isFull())

pilha.pop()
console.log("Pilha vazia:", pilha.isEmpty())

const exp = "((1+2) * (3/4))"

console.log("Parênteses balanceados:", verificarParenteses(exp))