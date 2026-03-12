//Fatorial Recursivo:
//Implemente uma função recursiva para calcular o fatorial de um número
//inteiro nnn.
//Determine a complexidade de tempo do algoritmo.

function fatorial(n) {
  if (n === 0 || n === 1) {
    return 1
  }

  return n * fatorial(n - 1)
}

console.log(fatorial(5))

