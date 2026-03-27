const shoppingCart = [
    {name:'Shoe',price:1200,quantity:2},
    {name:'Shirt',price:2200,quantity:3},
    {name:'pant',price:3700,quantity:4},
    {name:'belt',price:600,quantity:6},
]
function cost(shoppingCart){
    let sum = 0;
    for(i=0;i<shoppingCart.length;i++){
        // 1st way 
        // const shopping = shoppingCart[i]
        // sum = sum + shopping.price; 

        // 2nd way 
        const product_total = shoppingCart[i].price * shoppingCart[i].quantity;
        console.log(product_total)
        sum = sum + product_total; 
    }
    return sum;
}
const totalcost =  cost(shoppingCart);
console.log("Grand Total:",totalcost);