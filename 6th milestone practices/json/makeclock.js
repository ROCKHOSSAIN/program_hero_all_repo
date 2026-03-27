let  count = 0
let intervalId;
function start(){
    const value = document.getElementById('counting');
    intervalId =  setInterval(()=>{
   
    value.innerText = ++count;
   },1000);
   

}
function stop(){
    clearInterval(intervalId);
   }
function reset(){
    clearInterval(intervalId);
    count = 0
    const value = document.getElementById('counting');
    value.innerText = count;
}
