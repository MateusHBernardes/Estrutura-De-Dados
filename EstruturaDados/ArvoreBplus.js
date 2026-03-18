class BPlusTree {

    constructor(){
        this.data = []
    }

    insert(v){
        this.data.push(v)
        this.data.sort((a,b)=>a-b)
        this.print()
    }

    print(){
        console.log("Folhas:", this.data)
    }
}

const bpt = new BPlusTree()

const vals = [15,5,25,10,20,30,35]

for(let v of vals)
    bpt.insert(v)