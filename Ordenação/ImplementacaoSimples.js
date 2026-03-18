// SELECTION SORT COM CONTAGEM

function selectionSort(arr){

    let comparacoes = 0
    let trocas = 0

    for(let i=0;i<arr.length-1;i++){

        let min = i

        for(let j=i+1;j<arr.length;j++){
            comparacoes++
            if(arr[j] < arr[min])
                min = j
        }

        if(min !== i){
            [arr[i],arr[min]] = [arr[min],arr[i]]
            trocas++
        }
    }

    console.log("Comparações:",comparacoes)
    console.log("Trocas:",trocas)

    return arr
}


// TESTE
console.log(selectionSort([9,5,2,8,1,4,7,3,6,0]))


// INSERTION SORT PARA STRINGS

function insertionSortStrings(arr){

    for(let i=1;i<arr.length;i++){

        let key = arr[i]
        let j = i-1

        while(j>=0 && arr[j].localeCompare(key) > 0){
            arr[j+1] = arr[j]
            j--
        }

        arr[j+1] = key
    }

    return arr
}

console.log(insertionSortStrings(
["banana","uva","abacaxi","laranja","manga"]
))