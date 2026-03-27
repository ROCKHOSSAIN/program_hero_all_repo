//step no 1 add event listener
document.getElementById('btn-deposite').addEventListener('click',function(){

    // step 2 get the amount from deposite input feild 
    // by using . value get the amount 
    const depositeFeild = document.getElementById('deposite-feild');
    const newDepositeAmountString = depositeFeild.value;
    const newDepositeAmount = parseFloat(newDepositeAmountString)

    // step :get the current deposite total 
    // for non input tag (element other than input ,textarea )use innertdext to ge the text 
    const depositeTotalElement = document.getElementById('deposite-total');
    const previousDepositeTotalString = parseFloat(depositeTotalElement.innerText) ;
   
    const  currentDepositeTotal = previousDepositeTotalString + newDepositeAmount
    // set the deposite total 
    depositeTotalElement.innerText = currentDepositeTotal;

    const balanceTotalElement = document.getElementById('balance-total');
    const previousBalanceTotalString = balanceTotalElement.innerText ;
    const previousBalanceTotal = parseFloat(previousBalanceTotalString) ;
    
    // step-6:calculate current totla balance 
    const currentBalanceTotal  = previousBalanceTotal+ newDepositeAmount;
// set the balance total
    balanceTotalElement.innerText = currentBalanceTotal;
    // step-7 clear the deposite field
    depositeFeild.value = ' '
})
