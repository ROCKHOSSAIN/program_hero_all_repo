// get even for 
// const arr= [1,3,5,7,9]
// for(const n of arr){
//     console.log(n+1)
// }

// get even by map 
const arr= [1,3,5,7,9]
const number = arr.map(n=>n+1)
console.log(number);

const arr2= [10,31,50,37,90]
const number2 = arr2.filter(n=>n%10===0)
console.log(number2)