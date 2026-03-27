const numbers = [2,3,6,8,9];
const doubled =numbers.map(n=>n*2)
const square = numbers.map(n=>Math.pow(n,2))
console.log(square);

const friends = ['tom','henry','michel'];
const length = friends.map(frnd=>frnd.length);
console.log(length);
const firstletter =friends.map(friend=>friend[0]);
console.log(firstletter);