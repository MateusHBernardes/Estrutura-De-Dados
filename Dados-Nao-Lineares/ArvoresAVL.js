//Árvores AVL:
//Implemente uma árvore AVL com as operações de inserção e remoção,
//garantindo que a árvore permaneça balanceada após cada operação.

class Node{
  constructor(v){ this.v=v; this.l=null; this.r=null; this.h=1 }
}

const h=n=>n?n.h:0
const bal=n=>h(n.l)-h(n.r)

function rotR(y){
  let x=y.l; y.l=x.r; x.r=y
  y.h=1+Math.max(h(y.l),h(y.r))
  x.h=1+Math.max(h(x.l),h(x.r))
  return x
}

function rotL(x){
  let y=x.r; x.r=y.l; y.l=x
  x.h=1+Math.max(h(x.l),h(x.r))
  y.h=1+Math.max(h(y.l),h(y.r))
  return y
}

function insert(n,v){
  if(!n) return new Node(v)
  if(v<n.v) n.l=insert(n.l,v)
  else if(v>n.v) n.r=insert(n.r,v)

  n.h=1+Math.max(h(n.l),h(n.r))
  let b=bal(n)

  if(b>1 && v<n.l.v) return rotR(n)
  if(b<-1 && v>n.r.v) return rotL(n)
  if(b>1){ n.l=rotL(n.l); return rotR(n) }
  if(b<-1){ n.r=rotR(n.r); return rotL(n) }

  return n
}

function remove(n,v){
  if(!n) return null
  if(v<n.v) n.l=remove(n.l,v)
  else if(v>n.v) n.r=remove(n.r,v)
  else{
    if(!n.l||!n.r) return n.l||n.r
    let t=n.r; while(t.l) t=t.l
    n.v=t.v; n.r=remove(n.r,t.v)
  }

  n.h=1+Math.max(h(n.l),h(n.r))
  let b=bal(n)

  if(b>1 && bal(n.l)>=0) return rotR(n)
  if(b>1){ n.l=rotL(n.l); return rotR(n) }
  if(b<-1 && bal(n.r)<=0) return rotL(n)
  if(b<-1){ n.r=rotR(n.r); return rotL(n) }

  return n
}

let root=null
;[10,20,30,40,50,25].forEach(v=>root=insert(root,v))
root=remove(root,40)