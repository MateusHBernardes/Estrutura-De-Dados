// HASH PARA INTEIROS
function hashInt(key) {
    const m = 10
    return key % m
}

// HASH PARA STRINGS
function hashString(str) {
    const m = 10
    let sum = 0

    for (let i = 0; i < str.length; i++) {
        sum += str.charCodeAt(i)
    }

    return sum % m
}

// TESTES
console.log(hashInt(25))
console.log(hashString("Mateus"))