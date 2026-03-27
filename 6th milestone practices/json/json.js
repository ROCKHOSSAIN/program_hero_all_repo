const shop = {
    owner:'alia',
    address:{
        street:'kochukhet',
        city:'dhaka',
        country:'BD'
    },
    products:['laptop','mic','monitor'],
    revinew:45000,
    isOpen:true,
    isNew:false
}
console.log(shop);
const shopJson = JSON.stringify(shop);
console.log(shopJson);
const shopObject = JSON.parse(shopJson);
console.log(shopObject);