const products = [
    {name:'laptop',price:3200,brand:'lenevo',color:'green'},
    {name:'phone',price:7200,brand:'iphone',color:'white'},
    {name:'watch',price:2200,brand:'casio',color:'blue'},
    {name:'sunglass',price:300,brand:'ribon',color:'black'},
    {name:'camera',price:109000,brand:'cannon',color:'gray'}
];
for(const product in products){
    console.log(products[product]);
}
const newProduct = {name:'webcam',price:15000,color:'black'}
const newProducts = [...products,newProduct];
console.log(newProducts);
const remainingProduct = products.filter(p=>p.name!=='phone')

console.log(remainingProduct);
//another way to find out the product which one should remove
// const remainingProduct = products.filter(p=>p.name==='phone')
// if(remainingProduct!==-1){
//     products.splice(remainingProduct,1)
// }
// console.log(remainingProduct);