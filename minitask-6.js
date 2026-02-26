const data = {
    id : 1, meta: {author:'jane',tags:['js','es6']}}


const {id} = data
console.log(id)
const {meta : {author : penulis }} = data
console.log(penulis)
const{meta : {tags : [akhir,]}} = data
console.log(akhir)
