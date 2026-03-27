var student={
    names:'Rocky',
    Roll:20015,
    group:'cse',
    height:5.7
}
const keys = Object.keys(student);
const value = Object.values(student);
console.log(keys);
console.log(value);
for(i=0;i<keys.length;i++){
    var propertyName = keys[i];
    var propertyvalue=student[propertyName];
    console.log(propertyName,propertyvalue);
}
//another way
for(var propertyName in student){
    const value = student[propertyName];
    console.log(propertyName,value);
}