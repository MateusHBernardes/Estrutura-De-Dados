function customHash(str) {

    let hash = 0
    const m = 100

    for (let i = 0; i < str.length; i++) {
        hash = (hash * 31 + str.charCodeAt(i)) % m
    }

    return hash
}

// TESTE DISTRIBUIÇÃO
let used = new Array(100).fill(0)

const words = ["java","python","hash","table","node","react","css","html"]

for (let w of words) {
    used[customHash(w)]++
}

console.log(used)