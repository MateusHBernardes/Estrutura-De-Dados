// 2. Lista Simplesmente Encadeada:
// ○ Implemente uma lista simplesmente encadeada com as seguintes operações:
// inserir no início, inserir no final e remover de uma posição específica.
// ○ Modifique o código anterior para permitir a busca de um elemento por valor.

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  // Inserir no início
  inserirInicio(value) {
    const novo = new Node(value);
    novo.next = this.head;
    this.head = novo;
  }

  // Inserir no final
  inserirFinal(value) {
    const novo = new Node(value);

    if (!this.head) {
      this.head = novo;
      return;
    }

    let atual = this.head;

    while (atual.next) {
      atual = atual.next;
    }

    atual.next = novo;
  }

  // Remover por posição
  removerPosicao(pos) {
    if (!this.head) return null;

    if (pos === 0) {
      this.head = this.head.next;
      return;
    }

    let atual = this.head;
    let anterior = null;
    let i = 0;

    while (atual && i < pos) {
      anterior = atual;
      atual = atual.next;
      i++;
    }

    if (atual) {
      anterior.next = atual.next;
    }
  }

  // Buscar por valor
  buscar(valor) {
    let atual = this.head;
    let pos = 0;

    while (atual) {
      if (atual.value === valor) {
        return pos;
      }

      atual = atual.next;
      pos++;
    }

    return -1;
  }

  // Mostrar lista
  mostrar() {
    let atual = this.head;

    while (atual) {
      console.log(atual.value);
      atual = atual.next;
    }
  }
}

const lista = new LinkedList();

lista.inserirInicio(3);
lista.inserirInicio(1);
lista.inserirFinal(5);
lista.inserirFinal(8);

lista.mostrar();

console.log("Posição do 5:", lista.buscar(5));

lista.removerPosicao(2);

console.log("Depois da remoção:");
lista.mostrar();