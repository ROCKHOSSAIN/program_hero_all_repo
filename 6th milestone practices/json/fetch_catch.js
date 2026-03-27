
// 1st system 
 function getfetch1(getUrl){
     fetch(getUrl)
     .then(res=>res.json())
     .then(data=>
         console.log(data) 
     )
     .catch(err=>{
         console.log(err.message)
     })
 }
 getfetch1('https://openapi.programming-hero.com/api/phones?search=iphone')