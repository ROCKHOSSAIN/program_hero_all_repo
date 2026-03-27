const instructor = [
    {name:'nodi',age:28,position:'senior'},
    {name:'afif',age:26,position:'junior'},
    {name:'shobuj',age:30,position:'senior'}
];
const pos =instructor.filter(p=>p.position==='senior');
console.log(pos);
const ages=instructor.map(boyosh=>boyosh.age)
let totalAge = 0
for(const age of ages){
   totalAge = totalAge+ age;
}
console.log('map:Total Age:', totalAge);

// by using reduce 
const totalages=instructor.reduce((p,c)=>p+c.age,0);
console.log("Reduce:total age:",totalages);

// console.log(maxage);
// const maxage = Math.max(...senior);