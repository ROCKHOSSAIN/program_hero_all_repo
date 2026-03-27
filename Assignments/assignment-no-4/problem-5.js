
function canPay(changeArray, totalDue) {
    let sum = 0;
    if(changeArray.length === 0){
        return "Enter valid array!!";
    }
    else if(changeArray.length > 0){
        for(let i=0;i<changeArray.length;i++){
            const element = changeArray[i];
            sum = sum + element;
    
        }
    
    }
    
        if(sum>=totalDue){
            return true;
        }else{
            return false;
        }
    
    }
    
    
const array = [1,2,5];
const chips_price=10;
const result = canPay(array, chips_price);
console.log(result);