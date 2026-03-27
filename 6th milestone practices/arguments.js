function sum(a,b,c){
    const arg = [...arguments];//dot dot dot diye sobgulare nise
    console.log(arg);
    const result = a+b+c;
    return result;
}
const total = sum(10,20,30,40,50);


