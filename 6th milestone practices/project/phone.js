const loadPhone = async (searchText) =>{
    const res = await fetch(`https://openapi.programming-hero.com/api/phones?search=${searchText}`)
    const data = await res.json();
    const phones = data.data
    // console.log(data.data)
    displayPhones(phones);
}
const displayPhones = phones =>{
    const cardContainer = document.getElementById('phone-container');
    cardContainer.textContent='';
    const showAll = document.getElementById('show-container');
    if(phones.length > 12){
     showAll.classList.remove('hidden');
    }
    else{
     showAll.classList.add('hidden');

    }
    phones = phones.slice(0,12);
    phones.forEach(phone => {
         console.log(phone);
         const phoneCard = document.createElement('div')
    phoneCard.classList= `card bg-gray-100 shadow-xl p-4 my-3`
    phoneCard.innerHTML = `
    <figure><img src="${phone.image}" alt="Shoes" /></figure>
                    <div class="card-body">
                      <h2 class="card-title">${phone.phone_name}</h2>
                      <p>If a dog chews shoes whose shoes does he choose?</p>
                      <div class="card-actions justify-center">
                        <button onclick="handleShowAll('${phone.slug}')" class="btn btn-primary">Show more Details</button>
                      </div>
                    </div>

    `;
    cardContainer.appendChild(phoneCard);
    });
    toggleLoadingSpinner(false);
}
const handleSearch= () =>{
  toggleLoadingSpinner(true);
      const searchField = document.getElementById('search-field');
      const searchText = searchField.value;
      // console.log(searchText);
      loadPhone(searchText);

}
// const handleSearch2 =()=>{
//   toggleLoadingSpinner(true);
//   const searchField2 = document.getElementById('search-field2');
//   const searchText = searchField2.value;
//   loadPhone(searchText);

// }

const toggleLoadingSpinner = (isloading) =>{
  const loadingspinner = document.getElementById('loading-spinner');
  if(isloading){
    loadingspinner.classList.remove('hidden');
  }
  else{
    loadingspinner.classList.add('hidden');
  }
}
const handleShowAll = async (id) =>{
 console.log(`click show details`,id);
 const res = await fetch(`https://openapi.programming-hero.com/api/phones?search={id}`);
 const data = await res.json();
  const phone = data.data;
  showPhoneDetails(phone);
}
const showPhoneDetails = (phone) =>{
  console.log(phone);
  const phoneName = document.getElementById('show_details_phone_name');
  phoneName.innerText = phone.name

  show_details_modal.showModal();
}
// loadPhone();
  