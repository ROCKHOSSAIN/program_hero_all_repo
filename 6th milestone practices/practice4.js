const n1= [1,2,3]
const n2= [4,9,10,200,5,6]
const arr=(arr1,arr2)=>{
    const total = [...arr1, ...arr2];
    const newArray = [];
    newArray.push(...total);
    const max = Math.max(...newArray)

    return {
        newArray,
        max
    }
}
const add = arr(n1,n2);
console.log(add.newArray);
console.log(add.max);
