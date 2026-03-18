class HashTableLinear {

    constructor(size = 10) {
        this.size = size
        this.table = new Array(size).fill(null)
    }

    hash(key) {
        return key % this.size
    }

    insert(key, value) {

        let index = this.hash(key)

        while (this.table[index] !== null) {
            index = (index + 1) % this.size
        }

        this.table[index] = { key, value }
    }

    search(key) {

        let index = this.hash(key)
        let start = index

        while (this.table[index] !== null) {

            if (this.table[index].key === key)
                return this.table[index].value

            index = (index + 1) % this.size

            if (index === start) break
        }

        return null
    }
}

// TESTE
const hash = new HashTableLinear()

for (let i = 0; i < 9; i++) {
    hash.insert(i * 10, i)
}

console.log(hash)