const names = ['abul','kabul',"bulbul",'chagul','pagul','bulbul','abul','rabul','chagul']
const unique = [];
function removeDuplicates(names){
    for(let i=0;i<names.length;i++){
        const name = names[i]
        if(unique.includes(name)===false){
            unique.push(name);
        }
    }
    return unique;

    
}
const remove = removeDuplicates(names);
console.log(remove);