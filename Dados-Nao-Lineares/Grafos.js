class Graph{
  constructor(){ this.adj={} }

  addNode(v){ if(!this.adj[v]) this.adj[v]=[] }

  addEdge(u,v,w=1,dir=false){
    this.adj[u].push({n:v,w})
    if(!dir) this.adj[v].push({n:u,w})
  }

  dfs(v,vis=new Set()){
    vis.add(v)
    console.log(v)
    for(let x of this.adj[v])
      if(!vis.has(x.n)) this.dfs(x.n,vis)
  }

  bfs(s){
    let q=[s], vis=new Set([s])
    while(q.length){
      let v=q.shift()
      console.log(v)
      for(let x of this.adj[v])
        if(!vis.has(x.n)){
          vis.add(x.n)
          q.push(x.n)
        }
    }
  }

  dijkstra(s){
    let d={}, pq=[[0,s]]
    Object.keys(this.adj).forEach(v=>d[v]=Infinity)
    d[s]=0

    while(pq.length){
      pq.sort((a,b)=>a[0]-b[0])
      let [dist,u]=pq.shift()

      for(let x of this.adj[u]){
        let nd=dist+x.w
        if(nd<d[x.n]){
          d[x.n]=nd
          pq.push([nd,x.n])
        }
      }
    }
    return d
  }
}

const g=new Graph()

;["A","B","C","D"].forEach(v=>g.addNode(v))

g.addEdge("A","B")
g.addEdge("A","C")
g.addEdge("B","D")

g.dfs("A")
g.bfs("A")

// grafo direcionado com pesos
const gd=new Graph()

;["A","B","C","D"].forEach(v=>gd.addNode(v))

gd.addEdge("A","B",1,true)
gd.addEdge("A","C",4,true)
gd.addEdge("B","C",2,true)
gd.addEdge("C","D",1,true)

console.log(gd.dijkstra("A"))