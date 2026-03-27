const numbers = [4,5,2,7,8];

// 1st way broadly 

// function doubleIt(num){
// console.log('Num Now:',num);
// return num * 2;
// }

// 2nd way shortly 

// const doubleIt = n =>n*2
// const result  = numbers.map(doubleIt)

// 3rd way less short 
const result  = numbers.map(n =>n*2)
console.log(result);