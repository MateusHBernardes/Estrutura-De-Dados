class HashTableChaining {

    constructor(size = 10) {
        this.size = size
        this.table = new Array(size).fill(null).map(() => [])
    }

    hash(key) {
        return key % this.size
    }

    insert(key, value) {
        const index = this.hash(key)
        this.table[index].push({ key, value })
    }

    search(key) {
        const index = this.hash(key)

        for (let pair of this.table[index]) {
            if (pair.key === key) return pair.value
        }

        return null
    }

    remove(key) {
        const index = this.hash(key)

        this.table[index] = this.table[index].filter(p => p.key !== key)
    }
}

// TESTE
const hash = new HashTableChaining()

hash.insert(10, "A")
hash.insert(20, "B")
hash.insert(30, "C")

console.log(hash.search(20))

hash.remove(20)
console.log(hash.search(20))