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

const array = [4,4]
const result = sortMaker(array);
console.log(result);