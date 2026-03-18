function stableHeapSort(arr){

    let indexed = arr.map((v,i)=>({v,i}))

    indexed.sort((a,b)=> a.v === b.v
        ? a.i - b.i
        : a.v - b.v)

    return indexed.map(x=>x.v)
}

function stableSelection(arr){

    for(let i=0;i<arr.length-1;i++){

        let min=i

        for(let j=i+1;j<arr.length;j++)
            if(arr[j] < arr[min])
                min=j

        let key = arr[min]

        while(min > i){
            arr[min]=arr[min-1]
            min--
        }

        arr[i]=key
    }

    return arr
}