function mergeSort(arr){

    if(arr.length <= 1) return arr

    let mid = Math.floor(arr.length/2)

    let left = mergeSort(arr.slice(0,mid))
    let right = mergeSort(arr.slice(mid))

    return merge(left,right)
}

function merge(left,right){

    let result = []

    while(left.length && right.length){

        if(left[0] < right[0])
            result.push(left.shift())
        else
            result.push(right.shift())
    }

    return result.concat(left,right)
}


// QUICK SORT MEDIANA DE 3

function quickSort(arr){

    if(arr.length <= 1) return arr

    let first = arr[0]
    let mid = arr[Math.floor(arr.length/2)]
    let last = arr[arr.length-1]

    let pivot = [first,mid,last].sort((a,b)=>a-b)[1]

    let left = arr.filter(x => x < pivot)
    let equal = arr.filter(x => x === pivot)
    let right = arr.filter(x => x > pivot)

    return [...quickSort(left),...equal,...quickSort(right)]
}


// TESTE 50 NÚMEROS

let data = Array.from({length:50},()=>Math.floor(Math.random()*100))

console.time("Merge")
mergeSort([...data])
console.timeEnd("Merge")

console.time("Quick")
quickSort([...data])
console.timeEnd("Quick")