let availableItems = new Set(["cenment", "paint", "nails", "cenment", "paint", "nails", "sandpaper", "gloss paint"]);
availableItems.add("cement")
availableItems.add("nails")
availableItems.add("paint")

console.log(availableItems)

console.log(availableItems.has("cement bags"))
availableItems.delete("paint")

let supplier = new Set(["A&B dealer", "Mt stocks", "Rena", "A&B dealer", "Mt stocks", "Timez"])
supplier.add("A&B dealer")
supplier.add("Mt stocks")
supplier.add("Rena")
supplier.add("Timez")

console.log(supplier)

console.log(supplier.has("Rena"))