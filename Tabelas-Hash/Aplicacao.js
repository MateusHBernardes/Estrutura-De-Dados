class DictionaryHash {

    constructor(size = 20) {
        this.size = size
        this.table = new Array(size).fill(null).map(() => [])
    }

    hash(word) {
        let sum = 0
        for (let c of word)
            sum += c.charCodeAt(0)

        return sum % this.size
    }

    add(word, meaning) {
        const index = this.hash(word)
        this.table[index].push({ word, meaning })
    }

    get(word) {
        const index = this.hash(word)

        for (let item of this.table[index]) {
            if (item.word === word)
                return item.meaning
        }

        return "Palavra não encontrada"
    }

    remove(word) {
        const index = this.hash(word)
        this.table[index] =
            this.table[index].filter(i => i.word !== word)
    }
}

const dic = new DictionaryHash()

dic.add("hash", "estrutura de dados")
dic.add("js", "linguagem")

console.log(dic.get("hash"))
console.log(dic.get("python"))