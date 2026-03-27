const isActive = true;
const showUser=()=>console.log('user is identified!!');
const hideUser=()=>console.log('user is not identified!!');

// isActive ? showUser():hideUser();

// if isactive is true then showuser will call otherwise will terminate 
isActive && showUser();

isActive || hideUser();

//toggle -- change the boolean value
isActive = !isActive// as isactive is true then it will be false for(!)
