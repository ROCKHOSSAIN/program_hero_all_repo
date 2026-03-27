const player = [20,50,70,30,100,103,200];
const friends = ['tom','henry','michel'];
const selected = player.filter(p=>p>70);
const even = player.filter(p=>p%2===0)
const selectedFRIEND = friends.filter(frnd=>frnd.length>4)

console.log(selected);
console.log(even);
console.log(selectedFRIEND);