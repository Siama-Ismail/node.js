class Sale {
customerName = ""
itemName = ""
quantity = 0
costPrice = 1000
tax = 0.18


// let Sale = new Sale("Jane",'cement',2,1000, 12 ,1000)

constructor(itemName, quantity, costPrice, tax, isCredit, customerName, d){
    this.customerName = customerName
    this.itemName = itemName
    this.quantity = quantity
    this.costPrice = costPrice
    this.tax = tax
    this.isCredit = isCredit
  }
  validateTax(){
    if (this.tax > 20)
    {return "true"}
else {return "false"}
}}


let sale1 = new Sale("Jane",'cement',2,1000, 12 ,1000)

console.log(sale1)

console.log(sale1.validateTax())

const claculateTotalCost =() =>{
    return this.quantity*this.price*(1 + this.tax)
}


