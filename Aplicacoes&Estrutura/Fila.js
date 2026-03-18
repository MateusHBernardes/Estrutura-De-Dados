class FilaImpressao {

    constructor(){
        this.fila = []
    }

    adicionar(documento){
        this.fila.push(documento)
        console.log("Documento adicionado:",documento)
    }

    imprimir(){

        if(this.fila.length === 0){
            console.log("Fila vazia")
            return
        }

        let doc = this.fila.shift()

        console.log("Imprimindo:",doc)
    }
}


// TESTE

const impressora = new FilaImpressao()

impressora.adicionar("TCC.pdf")
impressora.adicionar("Relatorio.docx")

impressora.imprimir()
impressora.imprimir()

class Browser {

    constructor(){
        this.voltar = []
        this.avancar = []
        this.atual = null
    }

    visitar(pagina){

        if(this.atual)
            this.voltar.push(this.atual)

        this.atual = pagina
        this.avancar = []

        console.log("Visitando:",pagina)
    }

    voltarPagina(){

        if(this.voltar.length === 0) return

        this.avancar.push(this.atual)
        this.atual = this.voltar.pop()

        console.log("Voltou para:",this.atual)
    }

    avancarPagina(){

        if(this.avancar.length === 0) return

        this.voltar.push(this.atual)
        this.atual = this.avancar.pop()

        console.log("Avançou para:",this.atual)
    }
}