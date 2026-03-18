class HashEncadeamento {

    constructor(size) {
        this.size = size
        this.table = new Array(size).fill(null).map(() => [])
    }

    hash(key) {
        return key % this.size
    }

    inserir(key, value) {
        const index = this.hash(key)
        this.table[index].push({ key, value })
    }

    buscar(key) {

        const index = this.hash(key)

        for (let item of this.table[index]) {
            if (item.key === key)
                return item.value
        }

        return null
    }

    remover(key) {

        const index = this.hash(key)

        this.table[index] =
            this.table[index].filter(i => i.key !== key)
    }
}


function testarDesempenho(size) {

    const hash = new HashEncadeamento(size)

    // inserindo 500 elementos
    for (let i = 0; i < 500; i++) {
        hash.inserir(i, i)
    }

    console.log("\nTabela tamanho:", size)

    console.time("Tempo de Busca")

    for (let i = 0; i < 500; i++) {
        hash.buscar(i)
    }

    console.timeEnd("Tempo de Busca")


    console.time("Tempo de Remoção")

    for (let i = 0; i < 500; i++) {
        hash.remover(i)
    }

    console.timeEnd("Tempo de Remoção")

}


// testes solicitados pelo exercício

testarDesempenho(50)
testarDesempenho(100)
testarDesempenho(250)