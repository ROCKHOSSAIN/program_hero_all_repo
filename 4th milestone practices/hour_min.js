function hour_min(hour){
    const onehour_minutes = 60;
    let total_min =hour * onehour_minutes;
    return {
        total_min,
        h : hour
    }
}
const minute =  hour_min(2);
console.log("Hour: ",minute.h);
console.log("Total minutes :",minute.total_min,"min");

