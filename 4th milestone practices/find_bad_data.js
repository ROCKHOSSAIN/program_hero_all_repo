const numbers = [2,5,7,-13]
function findingBadData(numbers){
    let negative = 0;
    for(let i=0;i<numbers.length;i++){
        
        if(numbers[i]<0){
            negative++;
        }
        
    }
    return negative;

}
const result = findingBadData(numbers);
console.log(result);