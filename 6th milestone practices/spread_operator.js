const friends = [4,5,3,7,8];
const bondhu = friends;
const dosto = [...friends];//spread operator use korle changes hoy na sob jaygay
console.log(dosto);
friends.push(100);
console.log(dosto);
console.log(friends);


//advanced
const sonkha = [...friends,999];//add extra elements while copying
console.log(sonkha);

//speread operator use
let num = [3,4,5]
let allnum = [1,2,...num,6,7];//as i use spread operator i will only get the values
console.log(allnum);

//speread operator use in object
const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const mergedObject = { ...obj1, ...obj2 };
console.log(mergedObject);

//speread operator use in string

const string = "hello";
const charArray = [...string]; 
console.log(string);

let {x,y,...z} = {x:1,y:2,a:3,b:4,c:5}
console.log(x);
console.log(y);
console.log(z);