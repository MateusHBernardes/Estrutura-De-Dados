const vetor = [1,2,3,4,5,6,7,8,9,10];

const buscar = (vetor, valor) => vetor.indexOf(valor);

const remover = (vetor, posicao) => 
  posicao >= 0 && posicao < vetor.length
    ? (vetor.splice(posicao, 1), true)
    : false;


console.log("Vetor original:", vetor);

const valorBuscado = 4;
const indice = buscar(vetor, valorBuscado);

console.log(
  indice !== -1
    ? `Valor ${valorBuscado} encontrado no índice ${indice}`
    : `Valor ${valorBuscado} não encontrado`
);

remover(vetor, 3);

console.log("Vetor final:", vetor);