//Heaps:
//Implemente um max-heap e escreva funções para inserir um novo elemento
//e remover o maior elemento.
//Use um heap para implementar uma fila de prioridades que sempre retorna o
//maior valor.

class MaxHeap{
  constructor(){ this.heap=[] }

  insert(v){
    this.heap.push(v)
    let i=this.heap.length-1
    while(i>0){
      let p=Math.floor((i-1)/2)
      if(this.heap[p]>=this.heap[i]) break
      ;[this.heap[p],this.heap[i]]=[this.heap[i],this.heap[p]]
      i=p
    }
  }

  remove(){
    if(this.heap.length===0) return null
    if(this.heap.length===1) return this.heap.pop()

    const max=this.heap[0]
    this.heap[0]=this.heap.pop()

    let i=0
    while(true){
      let l=2*i+1, r=2*i+2, maior=i
      if(l<this.heap.length && this.heap[l]>this.heap[maior]) maior=l
      if(r<this.heap.length && this.heap[r]>this.heap[maior]) maior=r
      if(maior===i) break
      ;[this.heap[i],this.heap[maior]]=[this.heap[maior],this.heap[i]]
      i=maior
    }
    return max
  }
}

const fila=new MaxHeap()

fila.insert(10)
fila.insert(40)
fila.insert(20)
fila.insert(5)

console.log(fila.remove()) // 40
console.log(fila.remove()) // 20