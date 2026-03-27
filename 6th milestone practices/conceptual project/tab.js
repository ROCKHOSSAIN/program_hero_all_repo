const handleCategory=async()=>{
    const res = await fetch('https://openapi.programming-hero.com/api/news/categories');
    const data = await res.json();
    const news = data.data.news_category;
 
    const tabcontainer = document.getElementById('tab-container');
    news.slice(0,3).forEach(category=>{
        const div = document.createElement('div');
        div.innerHTML=`
        <a onclick="handleCategoryId('${category.category_id}')" class="tab">${category.category_name}</a> 
        
        `
        tabcontainer.appendChild(div);
    })
    // console.log(data.data.news_category);

}

const handleCategoryId=async(categoryId)=>{
    // console.log(categoryId)
    const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${categoryId}`);
    const data = await res.json();
    
    const cardContainer = document.getElementById('card-container');
    cardContainer.innerHTML =" ";
    
    data.data?.forEach((news)=>{
        // console.log(news);
    const div =document.createElement('div');
    // div.classList=`card card-compact w-96 bg-base-100 shadow-xl`
    div.innerHTML =`
    <div class="card card-compact w-96 bg-base-100 shadow-xl py-5">
  <figure><img src="${news?.image_url}"></figure>
    <h2 class="card-title">${news?.title.slice(0,40)}</h2>
    <p>${news?.details.slice(0,40)}</p>
    <div class="card-actions justify-end">
      <button class="btn btn-primary">Buy Now</button>
      <button onclick="handleModel('${news._id}')" class="btn btn-primary">Details</button>
      
    </div>
    
    
    <p>total view:${news.total_view?news.total_view:"no view"}</p>

  </div>
</div>
    `
    cardContainer.appendChild(div);
    });
}   
const handleModel = async(newsId)=>{
    console.log(newsId);

    const res = await fetch(`https://openapi.programming-hero.com/api/news/${newsId}`);
    const data = await res.json();
    console.log(data.data[0]);
    const modalcontainer = document.getElementById('modal-container');
    const div = document.createElement('div');
    div.innerHTML=`
    <dialog id="my_modal_5" class="modal modal-bottom sm:modal-middle">
    <form method="dialog" class="modal-box">
    <h3 class="font-bold text-lg">${data.data[0].author.name}</h3>
    <p class="py-4">Press ESC key or click the button below to close</p>
    <div class="modal-action">
      <!-- if there is a button in form, it will close the modal -->
      <button class="btn">Close</button>
    </div>
  </form>
</dialog>
    `
    modalcontainer.appendChild(div);
    const modal = document.getElementById('my_modal_5');
    modal.showModal();
}

handleCategory();   
    
handleCategoryId('01');                                                                                                                              