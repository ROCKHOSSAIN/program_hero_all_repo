
function add(a,b){
    return a + b;
}


// function expression 
const add2 = function(a,b){
    return a + b;
}

// arrow function 
const add3 = (a,b)=>a+b; //simple kaj korte chaile ekhane function lekhe nai just return kore dicche 

const sum  = add3(10,220);
console.log(sum);


const multiply = (n1,n2,n3,n4)=>n1*n2*n3*n4;
const mul = multiply(2,2,3,1);
console.log(mul);