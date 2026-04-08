// let sales = new Map()
// sales.set('Maria',35_000)
// sales.set('Ken',400_000)
// .set(new Date('2025-03-31'), 500_000)

// console.log(sales)
// console.log(sales.get('Maria'))

// console.log(sales.get('maria'))
// if (sales.has('Maria')){
//     console.log(sales.get('maria'))
// }else{

// }


let inventory = new Map([
["cement", 100],
["nais", 1000],
["bricks", 3500],
["paint", 48]
])

console.log(inventory)
console.log("getting map value")
for (const item of inventory){
    console.log(item)
    console.log(item[0])
}


