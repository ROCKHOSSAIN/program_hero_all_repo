// function getElementById(elementId){
//     const withdrawField = document.getElementById(elementId);
//     const value  = withdrawField.value;
//     const conversion = parseFloat(value);
//     withdrawField.value = ' ';
//     return conversion;
    

// }
// function getTextById(text){
//     const withdrawTotal = document.getElementById(text);
//     const innertext = parseFloat(withdrawTotal.innerText);
//     return innertext;
// }
// function Intoal(elementId,total){
//     const textElement = document.getElementById(elementId);
//     textElement.innerText = total;
// }
// document.getElementById('btn-withdraw').addEventListener('click',function(){
//     const inputAmount = getElementById('withdraw-field');
//     const withdrawAmount = getTextById('withdraw-total');
//     const total = inputAmount + withdrawAmount;
//     Intoal('withdraw-total',total);
    

// })
// function getElementById(elementId){
//     const withdrawField = document.getElementById(elementId);
//     const value  = withdrawField.value;
//     const conversion = parseFloat(value);
//     withdrawField.value = ' ';
//     return conversion;
    

// }
// function getTextById(text){
//     const withdrawTotal = document.getElementById(text);
//     const innertext = parseFloat(withdrawTotal.innerText);
//     return innertext;
// }
// function Intoal(elementId,total){
//     const textElement = document.getElementById(elementId);
//     textElement.innerText = total;
// }
document.getElementById('btn-withdraw').addEventListener('click',function(){
    const inputAmount = getInputValue('withdraw-field');
    const withdrawAmount = getTextValue('withdraw-total');
    const total = inputAmount + withdrawAmount;
    getTotalvalue('withdraw-total',total);
    

})