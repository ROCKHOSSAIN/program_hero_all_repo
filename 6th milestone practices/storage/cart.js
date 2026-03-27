const addProduct=()=>{
    const productfield = document.getElementById('productname');
    const quantityfield = document.getElementById('productquantity');
    const product =productfield.value;
    const quantity =quantityfield.value;
    productfield.value ='';
    quantityfield.value ='';

    
    console.log(product,quantity)
    displayProduct(product,quantity);
    saveProductToLocalStorage(product, quantity)

}
const displayProduct=(product,quantity)=>{
  const productcontainer=  document.getElementById('product-container');
  const li = document.createElement('li');
  li.innerText=`
  product:${product} </br>
  Quantity:${quantity}
  `
  productcontainer.appendChild(li);
}
const getStoredshoppingCart = ()=>{
  let cart={}
  const storedcart = localStorage.getItem('cart');
  if(storedcart){
    cart = JSON.parse(storedcart);
  }
  return cart;
}
const saveProductToLocalStorage = (product, quantity)=>{
  const cart = getStoredshoppingCart();
  cart[product] = quantity;
  const cartStringField = JSON.stringify(cart);
  localStorage.setItem('cart',cartStringField); 
  // console.log(cart);
}