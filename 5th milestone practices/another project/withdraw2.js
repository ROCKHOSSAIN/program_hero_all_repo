
document.getElementById("btn-withdraw").addEventListener('click',function(){
    const newWithdrawAmount = getInputFieldValueById('withdraw-field');
    const previousWithdrawTotal = getTextElementValueById('withdraw-total');
    const newwithdrawTotal = previousWithdrawTotal + newWithdrawAmount;

    setTextElementValueById('withdraw-total',newwithdrawTotal);

    const previousBalanceTotal = getTextElementValueById('balance-total');
    const newBalanceTotal = previousBalanceTotal - newWithdrawAmount;
    setTextElementValueById('balance-total',newBalanceTotal);
}) 



// document.getElementById("btn-withdraw").addEventListener('click',function(){
//     const withdrawField = document.getElementById('withdraw-field');
//     const withdrawValue = parseFloat(withdrawField.value);
    
//     const balanceTotal = document.getElementById('balance-total');
//     const balancestringconvert = parseFloat(balanceTotal.innerText);
//     if(withdrawValue > balancestringconvert){
//         alert('nije kamaia taka vor!!')
//         return;
//     }

//     const withdrawTotal = document.getElementById('withdraw-total');
//     const withdrawstringconvert = parseFloat(withdrawTotal.innerText);

//     const totalamountwithdraw=withdrawstringconvert+withdrawValue;
//     withdrawTotal.innerText = totalamountwithdraw;

  

//     const totalamountbalance=balancestringconvert- withdrawValue;
//     balanceTotal.innerText = totalamountbalance;



//     withdrawField.value = ' ';

// })
