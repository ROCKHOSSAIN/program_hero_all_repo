let promise = new Promise(resolve=>{
    setTimeout(()=>resolve('done'),4000);
});
promise.then(alert);
