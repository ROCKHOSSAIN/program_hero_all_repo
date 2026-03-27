const data = [{id:1,name:'abdul',addres:'kochu khet'}];
console.log(data[0].addres);

const products = {
    count: 5000, // Corrected the syntax error: removed extra period and added a comma
    data: [
        { id: 1, name: 'lenevo laptop', price: 10000 },
        { id: 2, name: 'mackbook laptop', price: 8000 }
    ]
};

console.log(products.data[1].price); // Accessing the price property of the second object in data array

const user ={
    id:5001,
    name:'sariful raj',
    address:{
        city:'dhaka',
            country:'bd'
        // street:{
        //     first:'18/1 gobindodas ',
        //     second:'proibag',
        //     third:'no dorai'
            
        // },
        // city:'dhaka'
    }
}
// console.log(user.address.street.second);
console.log(user.address.street?.second);//question mark chaining bole na thakle undefined dekhabe error dkehabe na