var fruits=['Apple','Banana','Orange'];
var position= fruits.indexOf('Banana');
fruits[1]='Mango';
fruits.pop();
fruits.push('Watermelon');
console.log(position);
console.log(fruits);