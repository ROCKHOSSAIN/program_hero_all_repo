const alertUser=()=>{
    alert('Be alternative')
}
const seriousStudent=()=>{
    const serious = confirm('Are you a serious boy!!');

if(serious===true){
    alert('well keep it up!!')

}
else{
    console.log('valo hoia ja beta');
}
}
 const getName=()=>{
    const name=prompt('What is your name?');
    const names = document.getElementById('names');
    console.log(name);
   const div =  document.createElement('div');
   div.innerText=name;
   names.appendChild(div);

}