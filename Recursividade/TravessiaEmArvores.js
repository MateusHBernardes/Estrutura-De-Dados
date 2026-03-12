//Travessia em Árvores:
//Implemente um algoritmo recursivo para realizar o percurso in-order de uma
//árvore binária.
//Altere o código para implementar os percursos pre-order e post-order.

class Node {
  constructor(v) {
    this.v = v
    this.left = null
    this.right = null
  }
}

function inOrder(n) {
  if (!n) return
  inOrder(n.left)
  console.log(n.v)
  inOrder(n.right)
}

function preOrder(n) {
  if (!n) return
  console.log(n.v)
  preOrder(n.left)
  preOrder(n.right)
}

function postOrder(n) {
  if (!n) return
  postOrder(n.left)
  postOrder(n.right)
  console.log(n.v)
}

const r = new Node(1)
r.left = new Node(2)
r.right = new Node(3)

inOrder(r)
preOrder(r)
postOrder(r)