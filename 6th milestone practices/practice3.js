const numbers=[1,2,3,4]
const square=(n)=>{
    let total = 0;
    let avg = 0;
    for(let i=0;i<n.length;i++){
      
      total=total +  Math.pow(n[i],2);
    
      
    }
    const average = total/n.length
    return {total,average};
}

const result = square(numbers);
console.log(result.total);
console.log(result.average);
