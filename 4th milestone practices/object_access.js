let student ={
    names:"ROCKY",
    age:24,
    height:5.7,
    color:"Grey"
}
const keys = Object.keys(student);
const values = Object.values(student);
for(i=0;i<keys.length;i++){  //for loop common
    const key = keys[i]
    console.log(keys[i],":",student[key]);
}

// for of loop 

// for(let key of keys){
    
//     console.log(student[key]);
// }

//for in loop
// for(let i in student){
//     console.log(typeof i,i);
//     console.log(student[i]);
// }