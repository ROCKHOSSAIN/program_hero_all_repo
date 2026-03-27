function checkAge(){
    const agefield = document.getElementById('age');
    const value = agefield.value;
    const errorTag = document.getElementById('Error')

    try{
        const age = parseInt(value);
        if(isNaN(age)){
            throw "please enter a number";
        }
        else if(age < 18){
            throw "baccha kaccha not allowed!!"
        }
        else if(age >33 ){
            throw "beta or beti hocche murubbi"
        }
        errorTag.innerHTML =' ';
    }
    catch(err){
        console.log('Error:',err);
        errorTag.innerHTML = `<h1 style="color:red">Error:  ${err}</h1>`;


    }
    finally{
        console.log('All done inside try catch');
    }
    console.log(1111);
}