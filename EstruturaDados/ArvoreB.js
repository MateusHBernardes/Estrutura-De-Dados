class BNode {

    constructor(leaf=false){
        this.leaf = leaf
        this.keys = []
        this.children = []
    }
}

class BTree {

    constructor(t){
        this.root = new BNode(true)
        this.t = t
    }

    insert(k){

        let r = this.root

        if(r.keys.length === 2*this.t-1){

            let s = new BNode(false)
            s.children[0] = r
            this.splitChild(s,0)
            this.root = s
            this.insertNonFull(s,k)

        }else{
            this.insertNonFull(r,k)
        }
    }

    insertNonFull(x,k){

        let i = x.keys.length-1

        if(x.leaf){

            x.keys.push(0)

            while(i>=0 && k < x.keys[i]){
                x.keys[i+1] = x.keys[i]
                i--
            }

            x.keys[i+1] = k

        }else{

            while(i>=0 && k < x.keys[i])
                i--

            i++

            if(x.children[i].keys.length === 2*this.t-1){
                this.splitChild(x,i)

                if(k > x.keys[i])
                    i++
            }

            this.insertNonFull(x.children[i],k)
        }
    }

    splitChild(x,i){

        let t = this.t
        let y = x.children[i]
        let z = new BNode(y.leaf)

        x.keys.splice(i,0,y.keys[t-1])
        x.children.splice(i+1,0,z)

        z.keys = y.keys.splice(t)
        y.keys.splice(t-1)

        if(!y.leaf)
            z.children = y.children.splice(t)
    }

    print(node=this.root,level=0){
        console.log("Level",level,node.keys)
        if(!node.leaf)
            for(let c of node.children)
                this.print(c,level+1)
    }
}

const tree = new BTree(3)

const values = [10,20,5,6,12,30,7,17]

for(let v of values){
    tree.insert(v)
    tree.print()
}