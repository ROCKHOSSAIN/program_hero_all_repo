//1st way
// const loadPhone2 = async () => {
//     const res = await fetch('https://openapi.programming-hero.com/api/phones?search=iphone')
//       .then(res => res.json())
//       .then(data => {
//         console.log(data); // Log data inside the callback
//         return data; // Return data for further use if needed
//       });
//   };
  
//   loadPhone2();

//2nd way
const loadPhone =async (searchText ,isShowAll)=>{
    const res =await fetch(`https://openapi.programming-hero.com/api/phones?search=${searchText}`)
    const data =await res.json()
    const phones = data.data;
    // console.log(phones)
    Displayphone(phones,isShowAll);

    }

    const Displayphone = (phones,isShowAll) =>{
        // 1st step take id 
        const phoneContainer = document.getElementById('phone-container');
        phoneContainer.textContent= ' ';
        const showallcontainer = document.getElementById('show-all-container');
        if(phones.length >12 && !isShowAll){
            showallcontainer.classList.remove('hidden');
        }else{
            showallcontainer.classList.add('hidden');

        }
        if(!isShowAll){
        phones = phones.slice(0,12);
        }
        phones.forEach(phone=>{
            // console.log(phone);
            // 2-create div
        const element = document.createElement('div');
        // create inner class list 
         element.classList = `card card-compact p-4 bg-gray-100 shadow-xl`; //i can use class list add 
        // create inner html code 
        
        element.innerHTML=`
        <figure><img src="${phone.image}" alt="Shoes" /></figure>
        <div class="card-body">
          <h2 class="card-title">${phone.phone_name}!</h2>
          <p>If a dog chews shoes whose shoes does he choose?</p>
          <div class="card-actions justify-end">
            <button onclick="handleShowDetail('${phone.slug}')" class="btn btn-primary">Show Details</button>
          </div>
        </div>
        `
        phoneContainer.append(element);


        });
        //hide loading spinner
        loadingSpinner(false)
        }
        const handleShowDetail =async (id)=>{
            console.log('show details',id);
            const res = await fetch(`https://openapi.programming-hero.com/api/phone/${id}`);
            const data = await res.json();
            // console.log(data);
            const phone = data.data
            showDetails(phone);

        }
        const showDetails = (phone)=>{
            const phoneName = document.getElementById('phone_name');
            phoneName.innerText = phone.name;
            const showDetailcontainer = document.getElementById('show-Detail-container');
            console.log(phone)
            showDetailcontainer.innerHTML = `
            <img src="${phone.image}" alt=""/>
            <h4 class="2xl">${phone?.mainFeatures?.storage}</h4>
            <p>GPS:${phone?.others?.GPS}</p>
            `
            showDetailsModal.showModal();
        }
        const handleSearch = (isShowAll)=>{
            loadingSpinner(true);
            const searchField = document.getElementById('search-field');
            const searchText = searchField.value
                console.log(searchText);
                loadPhone(searchText);
            
        }
        const loadingSpinner=(isloading)=>{
            const spinner = document.getElementById('loading-spinner');
            if(isloading){
            spinner.classList.remove('hidden');

            }else{
                spinner.classList.add('hidden');
            }
        }
        const handleShow=()=>{
            handleSearch(true);
        }
    // loadPhone();
      