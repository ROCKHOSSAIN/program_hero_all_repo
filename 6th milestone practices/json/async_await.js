
// 1st system 
async function getfetch1(getUrl){
    try{
        const response = await fetch(getUrl);
        const data = await response.json()
        console.log(data)
    }

    catch(err){
        console.log(err)
    }
}
getfetch1('https://openapi.programming-hero.com/api/phones?search=iphone')