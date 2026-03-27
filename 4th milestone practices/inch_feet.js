function inchfeet(inches){
var feet = inches/12
return feet;
}
var dadainch = 74
var result = inchfeet(dadainch);
console.log(result.toFixed(2));
console.log(typeof result)

var nanainches = 168;
var nanafeet = inchfeet(nanainches);
console.log("nana feet :",nanafeet)