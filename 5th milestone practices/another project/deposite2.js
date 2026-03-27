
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



// document.getElementById("btn-deposite").addEventListener('click',function(){
//     const depositField = document.getElementById('deposit-field');
//     const depositValue = parseFloat(depositField.value);
    
//     const depositeTotal = document.getElementById('deposite-total');
//     const depositstringconvert = parseFloat(depositeTotal.innerText);

//     const totalamountdeposit=depositstringconvert+depositValue;
//     depositeTotal.innerText = totalamountdeposit;

//     const balanceTotal = document.getElementById('balance-total');
//     const balancestringconvert = parseFloat(balanceTotal.innerText);

//     const totalamountbalance=balancestringconvert+depositValue;
//     balanceTotal.innerText = totalamountbalance;



//     depositField.value = ' ';

// })