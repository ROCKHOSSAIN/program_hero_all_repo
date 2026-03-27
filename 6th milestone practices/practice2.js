
const friends = ['sakib','hema','rabbi','soha'];
const filterNames =(arr)=>{
    const result = [];
    for(let i=0 ;i<arr.length;i++){
        
        if(arr[i].length %2 ==0){
            result.push(friends[i]);
    
        }
    }
    return result;
};
const array = filterNames(friends);
console.log(array);