function sumofnumber(number){
    let sum=1;
for(let i=1;i<=number;i++){
    sum = sum* i;
    console.log(i,sum)
}
return sum;
}
var fact = sumofnumber(5);
console.log(fact);