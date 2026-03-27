const phones = [
    {names:'Samsung',camera:12, storage :'32gb',price :36000,color:"silver"},
    {names:'Walton',camera:12, storage :'32gb',price :16000,color:"silver"},
    {names:'Iphone',camera:12, storage :'32gb',price :46000,color:"silver"},
    {names:'Xiaomi',camera:12, storage :'32gb',price :96000,color:"silver"},
    {names:'Oppo',camera:12, storage :'32gb',price :14000,color:"silver"},
    {names:'Nokia',camera:12, storage :'32gb',price :6000,color:"silver"},
    {names:'Htc',camera:12, storage :'32gb',price :86000,color:"silver"},
   
]
function chepeast_price(phones){
   let  chepeast = phones[0] ;
for(let i=0;i<phones.length;i++){
    const phone = phones[i];
    if(phone.price < chepeast.price){
        chepeast = phone;
    }
}
return chepeast;

}
const lowest_price = chepeast_price(phones);
console.log(lowest_price);