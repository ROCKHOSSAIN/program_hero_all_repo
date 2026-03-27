const STUDENT = {
    name : 'Rocky',
    age:20,
}
for(const element in STUDENT){
    console.log(STUDENT[element]);
}

const person = { name: "Alice", age: 30 };

Object.seal(person);

person.name = "Bob";   // Allowed: Changing existing property value
person.age = 31;       // Allowed: Changing existing property value
person.city = "Paris"; // Not allowed: Adding a new property
delete person.age;     // Not allowed: Deleting an existing property

console.log(person);   // Output: { name: 'Bob', age: 31 }
