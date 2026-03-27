function cubeNumber(number){

    if(typeof number!=="number"){
        return "please enter valid input !!";
    }
    else if(number > 0){
        const cube = parseInt(Math.pow(number,3));
        return cube ; 
    }
    else{
        return "please provide me all positive numbers";
    }
   
}
const result = cubeNumber();
console.log(result);