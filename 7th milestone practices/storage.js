const saveToLocalStorage = () => {
    const storageIdInput = document.getElementById('storage-id');
    const storageId = storageIdInput.value;
    const storageValueInput = document.getElementById('storage-value');
    const storageValue = storageValueInput.value;
   if(storageId && storageValue){
    localStorage.setItem(storageId, storageValue);

   }
  
    // Clear the input fields
    storageIdInput.value = '';
    storageValueInput.value = '';
  }
  