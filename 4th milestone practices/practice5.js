function make_avg(arr){
    var avg = 0;
    for(var i=0; i < arr.length ;i++){
        
        avg= arr[i]+avg;
    }
    var total = avg/arr.length;
    console.log(total);

}


const myarray = [10,20,30];
make_avg(myarray);