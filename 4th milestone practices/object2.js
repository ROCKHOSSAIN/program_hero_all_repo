var student={
    names:'Rocky',
    Roll:20015,
    group:'cse',
    height:5.7
}
console.log(student);//when you need specific value 
//1st way
var specific = student.group;
console.log(specific);
//2nd way
var specific2 = student['group'];//when you need specific value alternative way 
console.log(specific2);

//find properties
var properties = Object.keys(student);
//find values
var properties2 = Object.values(student);
console.log(properties);// to find the properties
console.log(properties2);// to find the vlaues

//3rd way
var propertyname = 'names';
var propertyvalue = student[propertyname];
console.log(propertyname,':',propertyvalue);

//set property values
//1st way ;
student.names = 'Ayesha';
console.log(student);
//2nd way ;

student['names']='Ria';
student['Roll']=23000;
student['group']='Business';
student['height']=5.4;
console.log(student);

//3rd way
student[propertyname]='Niaz';
console.log(student);