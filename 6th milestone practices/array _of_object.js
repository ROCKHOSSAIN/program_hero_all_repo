const products = [
    {id:1,name:'lenevo',price:6500},
    {id:2,name:'hp',price:16500},
    {id:3,name:'dell',price:89500},
    {id:4,name:'mac',price:226500},
]
const names =products.map(product=>product.name);
console.log(names);
const price = products.map(p=>p.price);
console.log(price);
const id = products.forEach(idNumber=>console.log(idNumber.id))
const expenses = products.filter(p=>p.price>20000);
console.log(expenses);
const affordable = products.find(p=>p.price>18000);
console.log(affordable);
const total = products.reduce((accumulator,current)=>accumulator+current.price,0)
console.log(total);