function permutar(arr){

    if(arr.length === 1) return [arr]

    let result = []

    for(let i=0;i<arr.length;i++){

        let rest = arr.slice(0,i).concat(arr.slice(i+1))

        for(let p of permutar(rest)){
            result.push([arr[i],...p])
        }
    }

    return result
}


function tspForcaBruta(matriz){

    let cidades = [1,2,3,4]

    let rotas = permutar(cidades)

    let melhor = Infinity

    for(let rota of rotas){

        let custo = 0
        let atual = 0

        for(let cidade of rota){

            custo += matriz[atual][cidade]
            atual = cidade
        }

        custo += matriz[atual][0]

        melhor = Math.min(melhor,custo)
    }

    return melhor
}

function tspVizinho(matriz){

    let n = matriz.length

    let visitado = Array(n).fill(false)

    let atual = 0

    let custo = 0

    visitado[0] = true

    for(let i=1;i<n;i++){

        let melhor = -1
        let dist = Infinity

        for(let j=0;j<n;j++){

            if(!visitado[j] && matriz[atual][j] < dist){

                dist = matriz[atual][j]
                melhor = j
            }
        }

        custo += dist
        atual = melhor
        visitado[melhor] = true
    }

    custo += matriz[atual][0]

    return custo
}