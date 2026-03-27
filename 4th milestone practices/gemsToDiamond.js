function gemsToDiamond(num1,num2,num3){
    let first_friend = num1  *21;
    let second_friend = num2  *32;
    let third_friend = num3 *43;
    let total = first_friend + second_friend + third_friend;
  
       if(total > 2000){
        return total-2000;
       }
       else{
        return total
       }
    }

const result = gemsToDiamond(100,5,1);
console.log(result);