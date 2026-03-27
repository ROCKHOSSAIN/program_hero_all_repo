const add = (a,b,c)=> a*b*c;
console.log(add(1,2,3));

function sum(a,b=7){
    console.log(a+b);
}
sum(7,8);