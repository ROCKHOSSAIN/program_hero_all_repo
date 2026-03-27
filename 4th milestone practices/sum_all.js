function findSum(num){
    var sum = 0;
    for(var i=0;i<num.length;i++){
   
        console.log("At index :",i,"Values :",num[i]);
        sum = sum + num[i];
    
    }
    return sum;

}

const arr = [10,20,30,04,50,06,70,08];
var total = findSum(arr);
console.log("TOTAL   :",total);