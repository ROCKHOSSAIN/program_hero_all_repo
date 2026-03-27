document.getElementById("btn-withdraw").addEventListener('click', function(event) {
    event.preventDefault();
    
    // Get the withdrawal amount from the input field
    const inputField = document.getElementById('withdraw-field');
    const withdrawValue = parseFloat(inputField.value); // Convert input value to a number
    
    // Clear the input field
    inputField.value = ' ';

    // Check if the withdrawal value is a valid number
    if (isNaN(withdrawValue)) {
        alert('Please provide a valid number!!');
        return;
    }

    // Get the current balance
    const balanceTotalElement = document.getElementById('balance-total');
    const previousBalanceTotalString = balanceTotalElement.innerText;
    const previousBalanceTotal = parseFloat(previousBalanceTotalString);

    // Check if withdrawal amount is greater than balance
    if (withdrawValue > previousBalanceTotal) {
        alert('Baper bank e taka nai');
        return;
    }

    // Get the previous withdrawal amount
    const withdrawId = document.getElementById('withdraw-total');
    const previousWithdrawAmount = parseFloat(withdrawId.innerText);

    // Calculate the new withdrawal total
    const currentWithdrawTotal = previousWithdrawAmount + withdrawValue;

    // Update the displayed withdrawal total
    withdrawId.innerText = currentWithdrawTotal;

    // Calculate and update the new balance
    const newBalanceTotal = previousBalanceTotal - withdrawValue;
    balanceTotalElement.innerText = newBalanceTotal;
});
