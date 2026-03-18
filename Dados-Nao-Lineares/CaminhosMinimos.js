class Graph{
  constructor(n){
    this.n=n
    this.adj=Array.from({length:n},()=>[])
    this.mat=Array.from({length:n},()=>Array(n).fill(Infinity))
    for(let i=0;i<n;i++) this.mat[i][i]=0
  }

  addEdge(u,v,w){
    this.adj[u].push([v,w])
    this.mat[u][v]=w
  }

  dijkstra(s){
    let d=Array(this.n).fill(Infinity)
    let vis=Array(this.n).fill(false)
    d[s]=0

    for(let i=0;i<this.n;i++){
      let u=-1
      for(let j=0;j<this.n;j++)
        if(!vis[j]&&(u===-1||d[j]<d[u])) u=j

      vis[u]=true

      for(let [v,w] of this.adj[u])
        if(d[u]+w<d[v]) d[v]=d[u]+w
    }
    return d
  }

  floyd(){
    let d=this.mat.map(r=>r.slice())

    for(let k=0;k<this.n;k++)
      for(let i=0;i<this.n;i++)
        for(let j=0;j<this.n;j++)
          if(d[i][k]+d[k][j]<d[i][j])
            d[i][j]=d[i][k]+d[k][j]

    return d
  }
}

let g=new Graph(4)

g.addEdge(0,1,3)
g.addEdge(0,2,7)
g.addEdge(1,2,1)
g.addEdge(2,3,2)

console.log(g.dijkstra(0))
console.log(g.floyd())