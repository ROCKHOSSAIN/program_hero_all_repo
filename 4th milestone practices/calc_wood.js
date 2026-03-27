function woodCalc(chairquantity,tablequantity,bedquantity){
    const perChairWood = 3;
    const pertableWood = 10;
    const perbedWood = 50;
    
   
    chair_total = perChairWood * chairquantity;
    table_total = pertableWood * tablequantity;
    bed_total = perbedWood * bedquantity;
    
    const total_wood =chair_total +  table_total + bed_total ;
    console.log(chair_total);
    console.log(table_total);
    console.log(bed_total);
    console.log("Total Wood:");
    console.log(total_wood);
}
let chair = 2
let table = 2
let bed = 5
const calculation = woodCalc(chair,table,bed);
