function odd_even(num){
    if(num%2==0){
        return true;
    }
    else{
        return false;
    }
}
var num1= 98;
var even = odd_even(num1) ;
console.log(even);
var num2= 117;
var odd = odd_even(num2) ;
console.log(odd);