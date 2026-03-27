console.log(1)
const timeoutId = setTimeout(()=>{
    console.log('lazy logged!!');
},4000)
console.log(2)
let num = 0;
const intervalId = setInterval(()=>{
    console.log(++num)
    if(num===10){
        clearInterval(intervalId);
    }
},1000)
console.log(4)
console.log(5)
console.log(6)