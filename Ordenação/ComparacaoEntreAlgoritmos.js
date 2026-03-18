// ================= MERGE SORT =================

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


// ================= QUICK SORT =================

function quickSort(arr){

    if(arr.length <= 1) return arr

    let pivot = arr[Math.floor(arr.length/2)]

    let left = arr.filter(x => x < pivot)
    let equal = arr.filter(x => x === pivot)
    let right = arr.filter(x => x > pivot)

    return [...quickSort(left),...equal,...quickSort(right)]
}


// ================= HEAP SORT =================

function heapSort(arr){

    function heapify(n,i){

        let largest = i
        let l = 2*i+1
        let r = 2*i+2

        if(l<n && arr[l] > arr[largest])
            largest = l

        if(r<n && arr[r] > arr[largest])
            largest = r

        if(largest !== i){
            [arr[i],arr[largest]]=[arr[largest],arr[i]]
            heapify(n,largest)
        }
    }

    let n = arr.length

    for(let i=Math.floor(n/2)-1;i>=0;i--)
        heapify(n,i)

    for(let i=n-1;i>0;i--){
        [arr[0],arr[i]]=[arr[i],arr[0]]
        heapify(i,0)
    }

    return arr
}


// ================= COMPARAÇÃO =================

for(let size of [100,1000,10000]){

    let data = Array.from(
        {length:size},
        ()=>Math.random()
    )

    console.log("\nTamanho:",size)

    console.time("Merge")
    mergeSort([...data])
    console.timeEnd("Merge")

    console.time("Quick")
    quickSort([...data])
    console.timeEnd("Quick")

    console.time("Heap")
    heapSort([...data])
    console.timeEnd("Heap")
}