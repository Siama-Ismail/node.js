const item =["cement", "nails", "bricks", "sand"]
item.forEach((value, index)=>{
   console.log(value, index) 
}
)

function log(callback){
    callback()
}

log(() =>{
console.log("sale log: added a new sale number 1")
})

function createCalculator(operation){
    
    if (operation == "add")
    return function (a, b) {
        return a + b
    }
}

const add =createCalculator("add")
console.log(add(5,7))


let prices = [35_000, 23_000, 5_000, 46000]










