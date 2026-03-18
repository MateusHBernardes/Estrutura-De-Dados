class Node {

    constructor(nome){
        this.nome = nome
        this.filhos = []
    }
}

class SistemaArquivos {

    constructor(){
        this.root = new Node("/")
    }

    inserir(nome){

        this.root.filhos.push(new Node(nome))

        console.log("Arquivo inserido:",nome)
    }

    buscar(nome){

        return this.root.filhos
            .find(f => f.nome === nome)
    }

    remover(nome){

        this.root.filhos =
            this.root.filhos
                .filter(f => f.nome !== nome)
    }
}