function getInputValue(inputField){
    const depositField = document.getElementById(inputField);
    const depositValue = depositField.value;
    const conversion = parseFloat(depositValue);
    depositField.value = ' ';
    return conversion;
}

function getTextValue(elementId){
    const elementfield = document.getElementById(elementId);
    const innertext = elementfield.innerText;
    const conversion = parseFloat(innertext);
    return conversion;
}

function getTotalvalue(elementId, Newtotal){
    const TextElement = document.getElementById(elementId);
    TextElement.innerText = parseFloat(Newtotal);
}

document.getElementById('btn-deposite').addEventListener('click',function(){
    const newDepositTotal = getInputValue('deposit-field');
    const previousDepositTotal = getTextValue('deposite-total');
    const newTotal = newDepositTotal + previousDepositTotal; // Add only the new deposit

    getTotalvalue('deposite-total', newTotal);

    const previousBalance = getTextValue('balance-total');
    const bankBalance = previousBalance + newDepositTotal; // Add only the new deposit

    getTotalvalue('balance-total', bankBalance);
});
