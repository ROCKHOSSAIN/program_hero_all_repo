let total = 0;
function handleclick(target){
    const selecteditemcontainer = document.getElementById('selected-items');
   
  
    if(selecteditemcontainer.childElementCount<5){
        const itemName =  target.parentNode.childNodes[3].innerText;
        const li = document.createElement('li');
        li.innerText = itemName;
        selecteditemcontainer.appendChild(li);
        const price =target.parentNode.childNodes[7].innerText.split(" ")[1];
        total =parseInt(total)+parseInt(price);
        document.getElementById('total').innerText = total;
        const discountcontainer = document.getElementById('discount').innerText.split(' ')[1];
        const Total = total * (1 - parseInt(discountcontainer)/100);
       document.getElementById('Grand').innerText = Total;
        
        
    }
        else{
            alert('You can only add up to 5 items.');
    
        }

}

// let total = 0;

// function handleclick(target) {
//     const selecteditemcontainer = document.getElementById('selected-items');

//     if (selecteditemcontainer.childElementCount < 5) {
//         const itemName = target.parentNode.childNodes[3].innerText;
//         const li = document.createElement('li');
//         li.innerText = itemName;
//         selecteditemcontainer.appendChild(li);

//         const price = parseInt(target.parentNode.childNodes[7].innerText.split(" ")[1]);
//         total += price;
//         document.getElementById('total').innerText = total;

//         const discountContainer = document.getElementById('discount').innerText.split(' ')[1];
//         const discountPercentage = parseInt(discountContainer);
        
//         const discountedTotal = total * (1 - discountPercentage / 100);
//         document.getElementById('Grand').innerText = discountedTotal.toFixed(2); // Update the discounted grand total
//     } else {
//         alert('You can only add up to 5 items.');
//     }
// }
