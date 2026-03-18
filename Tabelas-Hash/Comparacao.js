// ================= HASH COM ENCADEAMENTO =================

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
}


// ================= HASH COM PROBING LINEAR =================

class HashLinear {

    constructor(size) {
        this.size = size
        this.table = new Array(size).fill(null)
    }

    hash(key) {
        return key % this.size
    }

    inserir(key, value) {

        let index = this.hash(key)

        while (this.table[index] !== null) {
            index = (index + 1) % this.size
        }

        this.table[index] = { key, value }
    }

    buscar(key) {

        let index = this.hash(key)
        let start = index

        while (this.table[index] !== null) {

            if (this.table[index].key === key)
                return this.table[index].value

            index = (index + 1) % this.size

            if (index === start)
                break
        }

        return null
    }
}


// ================= COMPARAÇÃO =================

const N = 1000
const tamanhoTabela = 1333 // load factor ≈ 0.75

const encadeamento = new HashEncadeamento(tamanhoTabela)
const linear = new HashLinear(tamanhoTabela)


// INSERÇÃO

console.time("Inserção Encadeamento")

for (let i = 0; i < N; i++) {
    encadeamento.inserir(i, i)
}

console.timeEnd("Inserção Encadeamento")


console.time("Inserção Linear")

for (let i = 0; i < N; i++) {
    linear.inserir(i, i)
}

console.timeEnd("Inserção Linear")


// BUSCA

console.time("Busca Encadeamento")

for (let i = 0; i < N; i++) {
    encadeamento.buscar(i)
}

console.timeEnd("Busca Encadeamento")


console.time("Busca Linear")

for (let i = 0; i < N; i++) {
    linear.buscar(i)
}

console.timeEnd("Busca Linear")