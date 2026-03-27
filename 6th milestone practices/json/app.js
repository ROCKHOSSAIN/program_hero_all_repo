function loadData2(){
    fetch ('https://jsonplaceholder.typicode.com/todos/1')
    .then (res => res.json()) //taking response and convert to json
    .then (data => console.log(data));
}
function loadData3(){
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(data => displayUser(data));
}
function displayUser(data){
    console.log(data)
}