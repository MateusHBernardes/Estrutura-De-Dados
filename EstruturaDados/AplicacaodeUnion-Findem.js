class UnionFind {

    constructor(n) {
        this.parent = Array.from({length:n}, (_,i)=>i)
        this.rank = new Array(n).fill(0)
    }

    find(x){
        if(this.parent[x] !== x)
            this.parent[x] = this.find(this.parent[x])
        return this.parent[x]
    }

    union(x,y){

        let rx = this.find(x)
        let ry = this.find(y)

        if(rx === ry) return false

        if(this.rank[rx] < this.rank[ry])
            this.parent[rx] = ry
        else if(this.rank[rx] > this.rank[ry])
            this.parent[ry] = rx
        else{
            this.parent[ry] = rx
            this.rank[rx]++
        }

        return true
    }
}


function kruskal(vertices, edges){

    edges.sort((a,b)=>a.weight-b.weight)

    const uf = new UnionFind(vertices)
    let mst = []
    let cost = 0

    for(let e of edges){

        if(uf.union(e.u,e.v)){
            mst.push(e)
            cost += e.weight
        }
    }

    return {mst,cost}
}


const edges = [
    {u:0,v:1,weight:4},
    {u:0,v:2,weight:3},
    {u:1,v:2,weight:1},
    {u:1,v:3,weight:2},
    {u:2,v:3,weight:4}
]

const result = kruskal(4,edges)

console.log(result)