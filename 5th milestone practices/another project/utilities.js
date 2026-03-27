function getInputFieldValueById(inputFieldId) {
    const depositField = document.getElementById(inputFieldId);
    const depositValue = parseFloat(depositField.value);
    
    depositField.value = ''; // Clear the input field value
    return depositValue;
}

function getTextElementValueById(elementId) {
    const element = document.getElementById(elementId);
    const elementValueString = element.innerText;
    const value = parseFloat(elementValueString);
    return value;
}
function setTextElementValueById(elementId,newValue){
    const textElement = document.getElementById(elementId);
    textElement.innerText = newValue;
}

document.getElementById('btn-deposite').addEventListener('click', function() {
    const newDepositAmount = getInputFieldValueById('deposit-field');
    const previousDepositTotal = getTextElementValueById('deposite-total');

    const newDepositeTotal = previousDepositTotal + newDepositAmount;
    setTextElementValueById('deposite-total',newDepositeTotal)

    //get previous balance bt using the function 
    const previousBalanceTotal = getTextElementValueById('balance-total');
    const newBalanceTotal = previousBalanceTotal + newDepositeTotal;
    setTextElementValueById('balance-total',newBalanceTotal);
});
