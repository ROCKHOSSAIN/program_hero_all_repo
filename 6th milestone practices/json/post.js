function loadPost(){
    fetch ('https://jsonplaceholder.typicode.com/posts')
    .then(res => res.json())
    .then(data =>displayUser3(data))
}
function displayUser3(posts){
    const postContainer = document.getElementById('post-container');
    for(const post of posts){
        const div = document.createElement('div');
        console.log(post);
        div.classList.add('post')
        div.innerHTML = `
        <h5>User - ${post.userId}</h4>
        <h5>Post: ${post.title} </h5>
        <p>Post Description </p>
        `;
        postContainer.appendChild(div);
    }
}
loadPost();