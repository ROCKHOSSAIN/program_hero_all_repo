const person = {
    name:'rocky',
    profession:'Teacher',
    age:39,
    25:'year',
    'son-ye-jin':'actress',
    adress:'shahabag'
}
const prof1 = person.name;
console.log(prof1);
const prof2 = person['name']
console.log(prof2);
const names = 'name';
const prof3=person[names];
console.log(prof3)
// console.log(person.25) its not allowed as its number
console.log(person[25]);
console.log(person['son-ye-jin'])
person['name'] = 'ria';
console.log(person);
