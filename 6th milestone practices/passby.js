//primitive types are passed by values  number,string,boolean,that wont change
let num1 = 5;
let num2 = 7;
function multiply(a,b){
    a=27;
    const result = a*b;
    return result;
}
console.log(num1);
multiply(num1,num2);
console.log(num1);


//non primitive are pass by reference
let student1 = {name:'jalil',partner:'borsha'};
let student2 = {name:'raj',partner:'anika'};
function makeMovie(couple1,couple2){
    couple1.name = 'ononto';
    couple2.partner = 'porimoni';
}
console.log(student1,student2)
makeMovie(student1,student2);
console.log(student1,student2);