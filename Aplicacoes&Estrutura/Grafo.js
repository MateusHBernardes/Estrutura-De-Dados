class Grafo {

    constructor(){
        this.adj = {}
    }

    adicionarUsuario(u){
        this.adj[u] = []
    }

    amizade(u,v){
        this.adj[u].push(v)
        this.adj[v].push(u)
    }

    bfs(inicio,alvo){

        let fila = [[inicio,0]]

        let visitado = new Set()

        while(fila.length){

            let [u,d] = fila.shift()

            if(u === alvo)
                return d

            visitado.add(u)

            for(let viz of this.adj[u]){

                if(!visitado.has(viz))
                    fila.push([viz,d+1])
            }
        }

        return -1
    }
}