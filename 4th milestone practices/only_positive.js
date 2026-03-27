const numbers = [10,20,30,5,-70,90]

function onlypositive(){
   const newarray = [];
    for(i=0;i<numbers.length;i++){
        if(numbers[i] < 0){
            continue;
        }
        else{
      newarray.push(numbers[i]);
        }
    }
    console.log(newarray);
}
onlypositive();