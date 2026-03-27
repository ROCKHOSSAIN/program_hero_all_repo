//step 1:
document.getElementById('btn-submit').addEventListener('click',function(){
const emailField = document.getElementById('user-email');
const email = emailField.value;
const passwordFeild = document.getElementById('user-password');
const password = passwordFeild.value;

if(email === 'sontan@baap.com' && password === 'secret'){
    window.location.href = 'bank.html';
}
    
    else{
        alert('forgot your password !! enter correctly')
    }
})
