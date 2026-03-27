function leap_year(years){
    let i = 0;
    var SortedYear = [];
    for(i=0;i<years.length;i++){
        if(years[i]%4===0){
            if(years[i]%100 !== 0 || (years[i]%100 === 0 && years[i]%400 === 0)){
                SortedYear.push(years[i]);
               
            }
    }
    console.log("At index :",i,"Years :",years[i]);

}
return {
    sort : SortedYear
}
}

    let arr = [2000,2030,2040,2050,1960,2100,3400,1996]
   const array =  leap_year(arr);
   
   console.log("Before Sorted Leap Years :",arr)
   console.log("Sorted Leap Years :")
   console.log(array.sort);