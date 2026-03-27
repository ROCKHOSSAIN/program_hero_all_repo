const sections = document.querySelectorAll('section')
for(const section of sections){
   section.style.border = '2px solid green';
   section.style.marginBottom = '5px';
   section.style.borderRadius = '15PX';
   section.style.paddingLeft= '7px';
   section.style.backgroundColor= 'skyblue';

}
// const placescontainer = document.getElementById('places-container');
// placescontainer.style.backgroundColor = 'Gray';
const placescontainer = document.getElementById('places-container');
placescontainer.classList.add('yellow-bg');
placescontainer.classList.remove('large-text')