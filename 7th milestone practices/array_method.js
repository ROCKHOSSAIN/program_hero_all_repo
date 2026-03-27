const products = [
    {name:'laptop',price:3200,brand:'lenevo',color:'green'},
    {name:'phone',price:7200,brand:'iphone',color:'white'},
    {name:'watch',price:2200,brand:'casio',color:'blue'},
    {name:'sunglass',price:300,brand:'ribon',color:'black'},
    {name:'camera',price:109000,brand:'cannon',color:'gray'}
];
const array = [];
// 1st way 
// const prices=products.map(function(price){
//     console.log(price.price)
// });
// 2nd way 
const brands = products.map(products=>products.brand);
    console.log(brands)
const prices = products.filter(products=>
    products.price>20000)
console.log(prices); 

const specificName = products.filter(p=> p.name.includes('n'));//filter will give those answers which are fullfilled
console.log(specificName);

const special = products.find(products => products.brand.includes('i'));//find  will give the first answer
console.log(special);
