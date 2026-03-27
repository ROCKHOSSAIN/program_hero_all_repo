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

function matchFinder(string1, string2){
    if(typeof string1!=="string" || typeof string2!=="string"){
        return "please enter valid input !!";
    }
    else if(string1.includes(string2)){
        return true;
    }
    else{
        return false;
    }
}

function sortMaker(arr){
    if(arr[0] > 0 && arr[1] > 0){
        if(arr[0] > arr[1]){
            
            return arr;
        }
    
        else if(arr[0] < arr[1]){
            const temp= arr[1];
             arr[1]= arr[0];
             arr[0]= temp;
            return arr;
        }
        else if(arr[0] === arr[1]){
            return "equal";
        }
    }
        else if(arr[0] < 0 || arr[1] < 0){
            return "Invalid Input";
        }
    
        else{
            return "please insert valid input!!";
        }
        
        
    }


    function findAddress(obj) {
        const streetName = obj.street || "__";
        const houseName = obj.house || "__";
        const societyName = obj.society || "__";
    
        return streetName + "," + houseName + "," + societyName;
    }


    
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