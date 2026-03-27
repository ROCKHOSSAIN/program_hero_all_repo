const getData = new Promise((resolve, reject) =>{
    const num = Math.random()*20;
    console.log(num);
    if(num < 10){
    resolve(` data available: :${num}`);

    }
    else{
    reject(`Data is more than 10 :${num}`);

    }
})
getData 
.then(data => console.log(data))
.catch(err => console.error('ERR :',err));