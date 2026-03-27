// where to add 
const places = document.getElementById('country');
// what  to be added 
const li = document.createElement('li');
li.innerText = 'Rocky'
//add the child
places.appendChild(li);

//where to add
const maincontainer = document.getElementById('main-content');

//what to be addes
const section = document.createElement('section');
const h1 = document.createElement('h1');
h1.innerText = "BANGLADESH IS BEAUTIFUL"
section.appendChild(h1);

const h2=document.createElement('h2');
h2.innerText = "USA IS BEAUTIFUL"
section.appendChild(h2);

const ul = document.createElement('ul');
const li1=document.createElement('li');
li1.innerText = 'Biriyani'
ul.appendChild(li1);

const li2=document.createElement('li');
li2.innerText = 'pulao'
ul.appendChild(li2);
section.appendChild(ul);

maincontainer.appendChild(section)


//set inner html directly
const sectionDress = document.createElement('section')
sectionDress.innerHTML = `
<h1>My dress section </h1>
<ul>
<li>T-shirt</li>
<li>Lungi</li>
<li>Pant</li>
</ul>
`
maincontainer.appendChild(sectionDress);