const a = 10;
const b = 20;
const string1 = 'this is incredible :'+ a + ' and other scores:' + b; //WE WONT USE BETTER TO USE BELOW
const string2 = `this is an amazing score ${a} and ${b}` //backtick diye amra dynamic vabe value nibo
const student = {
    name:'rocky',
    roll:20015,
}
const NameCollect = `the name is ${student.name= 'ria'} and roll is ${student.roll}`//here i can change name and get value like roll and name;
const arr = [1,2,6,8,9];
const num = `the number is reassign : ${arr[2] = 10 } and get numbers : ${arr[1]}` //number can reassign
console.log(string1);
console.log(string2);
console.log(NameCollect);
console.log(arr);
console.log(num);