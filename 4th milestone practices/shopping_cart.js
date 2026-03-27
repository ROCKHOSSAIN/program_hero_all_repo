const shoppingCart = [
    {name:'Shoe',price:1200},
    {name:'Shirt',price:2200},
    {name:'pant',price:3700},
    {name:'belt',price:600},
]
function cost(shoppingCart){
    let sum = 0;
    for(i=0;i<shoppingCart.length;i++){
        // 1st way 
        // const shopping = shoppingCart[i]
        // sum = sum + shopping.price; 

        // 2nd way 
        sum = sum + shoppingCart[i].price; 
    }
    return sum;
}
const totalcost =  cost(shoppingCart);
console.log(totalcost);