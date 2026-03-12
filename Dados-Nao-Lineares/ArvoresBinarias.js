//Árvores Binárias:
//Implemente uma árvore binária e crie as funções para realizar os percursos
//in-order, pre-order e post-order.
//Dado um conjunto de números, construa uma árvore binária de busca (BST)
//e implemente funções para inserir, buscar e remover elementos da árvore.

class Node {
  constructor(v){ this.v=v; this.l=null; this.r=null }
}

function insert(n,v){
  if(!n) return new Node(v)
  if(v<n.v) n.l=insert(n.l,v)
  else n.r=insert(n.r,v)
  return n
}

function search(n,v){
  if(!n) return false
  if(v===n.v) return true
  return v<n.v ? search(n.l,v) : search(n.r,v)
}

function remove(n,v){
  if(!n) return null
  if(v<n.v) n.l=remove(n.l,v)
  else if(v>n.v) n.r=remove(n.r,v)
  else{
    if(!n.l) return n.r
    if(!n.r) return n.l
    let m=n.r
    while(m.l) m=m.l
    n.v=m.v
    n.r=remove(n.r,m.v)
  }
  return n
}

function inOrder(n){ if(n){ inOrder(n.l); console.log(n.v); inOrder(n.r) } }
function preOrder(n){ if(n){ console.log(n.v); preOrder(n.l); preOrder(n.r) } }
function postOrder(n){ if(n){ postOrder(n.l); postOrder(n.r); console.log(n.v) } }

let root=null
;[10,5,15,3,7].forEach(v=>root=insert(root,v))

inOrder(root)
preOrder(root)
postOrder(root)
console.log(search(root,7))
root=remove(root,5)
inOrder(root)