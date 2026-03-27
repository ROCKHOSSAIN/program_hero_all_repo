function leap_year(num){
    if(num%4===0){
        if(num%100 !== 0 || (num%100 === 0 && num%400 === 0))
        return true;
    }
    else  
        return false;
}

var Leap = leap_year(2000);
console.log(Leap);