// function factorial(number){
//     let fact = 1;
//     for(let i=number;i>=1;i--){
//        fact = fact*i;
//     }
//     return fact;
// }
// const sum = factorial(5);
// console.log(sum);
function factorial(number){
    let fact = 1;
    let i = number;
    while(i>=1){
        fact = fact * i;
        
        i--;
        
    }
    return{
        fact,
        lastI:number
    };
    
}
const sum = factorial(5);
console.log("Factorial of : ",sum.lastI," is :",sum.fact);