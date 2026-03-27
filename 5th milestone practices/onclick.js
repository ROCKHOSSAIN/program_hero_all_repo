//option 2
function yellowbg(){
    document.body.style.backgroundColor='yellow';
}
//3rd way 

const green = document.getElementById('make-green');
green.onclick=makegreen;
function makegreen(){
    document.body.style.backgroundColor='green';

}

// 3rd way another [we will use sometime]
const redbutton = document.getElementById('make-red');
//    redbutton.onclick = makered; same as below
redbutton.onclick = function makered(){
    document.body.style.backgroundColor = 'red'
   }

//4th way
const purpleButton = document.getElementById('make-purple');
purpleButton.addEventListener('click',makepurple);
function makepurple(){
    document.body.style.backgroundColor = 'purple';
}

const makeskyBlue = document.getElementById('make-skyblue');
makeskyBlue.addEventListener('click',function makegreen(){
    document.body.style.backgroundColor = 'skyblue'
})

//option 4 final
//important definitely use it sometime
document.getElementById('make-orange').addEventListener('click',function makegreen(){
    document.body.style.backgroundColor = 'orange'
})