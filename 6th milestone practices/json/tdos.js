function loadTodos(){
fetch ('https://jsonplaceholder.typicode.com/todos')
.then(res => res.json())
.then(data => displayTodos(data))

}
function displayTodos(tdos){
    const todosContainer = document.getElementById('todos-container');
    for(const todos of tdos){
        const todoDiv = document.createElement('div');
        todoDiv.innerHTML=`
        <h3>title : ${todos.title}</h3>
        <p>User : ${todos.userId}</p>
        <p>Is Completed : ${todos.completed == 'true'? 'completed' : 'Not Completed'}</p>
        `;
        todosContainer.appendChild(todoDiv);

    }
}
