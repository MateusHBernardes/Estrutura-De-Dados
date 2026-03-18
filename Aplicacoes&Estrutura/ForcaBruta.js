function buscaBruta(texto,padrao){

    let n = texto.length
    let m = padrao.length

    for(let i=0;i<=n-m;i++){

        let j=0

        while(j<m && texto[i+j] === padrao[j])
            j++

        if(j === m)
            return i
    }

    return -1
}

console.log(
buscaBruta("estrutura de dados é legal","dados")
)

function construirLPS(padrao){

    let lps = Array(padrao.length).fill(0)

    let len = 0
    let i = 1

    while(i < padrao.length){

        if(padrao[i] === padrao[len]){
            len++
            lps[i] = len
            i++
        }else{

            if(len !== 0)
                len = lps[len-1]
            else{
                lps[i]=0
                i++
            }
        }
    }

    return lps
}


function kmp(texto,padrao){

    let lps = construirLPS(padrao)

    let i=0,j=0

    while(i < texto.length){

        if(texto[i] === padrao[j]){
            i++
            j++
        }

        if(j === padrao.length)
            return i-j

        else if(i < texto.length &&
                texto[i] !== padrao[j]){

            if(j !== 0)
                j = lps[j-1]
            else
                i++
        }
    }

    return -1
}