document.getElementById("btn-withdraw").addEventListener('click', function(event) {
    event.preventDefault();
    const inputField = document.getElementById('withdraw-field');
    const withdrawValue = inputField.value; // No need for parseFloat() here
    
    inputField.value = ' ';
    if(isNaN(withdrawValue)){ //if anyone put character then it is NOt a number 
        alert('please provide a valid number!!');
        return;
    }

    const balanceTotalElement = document.getElementById('balance-total');
    const previousBalanceTotalString = balanceTotalElement.innerText;
    const previousBalanceTotal = parseFloat(previousBalanceTotalString);

    if(withdrawValue > previousBalanceTotal){
        alert('baper bank e taka nai');
        return;
    }
    const withdrawId = document.getElementById('withdraw-total');
    const previousWithdrawAmount = parseFloat(withdrawId.innerText); // Get previous total

   

    const currentWithdrawTotal = previousWithdrawAmount + parseFloat(withdrawValue); // Calculate new total

    // const adding withdrawamount 

    withdrawId.innerText = currentWithdrawTotal; // Update the displayed total -- 

    // here balance is taking another time 
   

    const newBalanceTotal = previousBalanceTotal - withdrawValue
    balanceTotalElement.innerText = newBalanceTotal

});



