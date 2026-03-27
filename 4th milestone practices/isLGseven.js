function isLGSeven(num){
    if(num<7){
        const value = num - 7
        return value
    }
    if(num>7){
        const value = num*2
        return value
    }
}
const result = isLGSeven(15);
console.log(result);