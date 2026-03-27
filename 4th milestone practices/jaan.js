var price1 = '10';
var price2 = 10;
var price3 = price1+price2;

console.log(price3);

var num1 = 1.028421421;
var num2 = 2.03248;
var sum = num1+num2;
sum = sum.toFixed(2);
console.log(sum);

var num1 = 1.028421421;
var num2 = 2.03248;
var sum = num1 + num2;
sum = Math.floor(sum); // Round to the nearest integer
console.log(sum); // Output: 4 (because 3.060901421 is closer to 4 than to 3)
