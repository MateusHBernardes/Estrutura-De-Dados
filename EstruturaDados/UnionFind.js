class UnionFind {

    constructor(n) {
        this.parent = new Array(n)
        this.rank = new Array(n).fill(0)

        for (let i = 0; i < n; i++)
            this.parent[i] = i
    }

    find(x) {
        if (this.parent[x] !== x)
            this.parent[x] = this.find(this.parent[x])
        return this.parent[x]
    }

    union(x, y) {

        let rootX = this.find(x)
        let rootY = this.find(y)

        if (rootX === rootY)
            return

        if (this.rank[rootX] < this.rank[rootY])
            this.parent[rootX] = rootY
        else if (this.rank[rootX] > this.rank[rootY])
            this.parent[rootY] = rootX
        else {
            this.parent[rootY] = rootX
            this.rank[rootX]++
        }
    }
}


// TESTE COMPONENTES CONECTADOS

const uf = new UnionFind(6)

const arestas = [
    [0,1],
    [1,2],
    [3,4]
]

for (let [u,v] of arestas)
    uf.union(u,v)

for (let i = 0; i < 6; i++)
    console.log(i, "->", uf.find(i))