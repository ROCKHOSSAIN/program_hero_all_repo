const glass = {
    name : 'heroisko',
    brand:'singapure',
    iscleaned:'true',

}
const keys = Object.keys(glass);
const values = Object.values(glass);
const entries_paris = Object.entries(glass);
glass.price = 5000;
glass.color = 'blur';
// Object.freeze(glass); //freeze dile next er push kaj korbe na
glass.source = 'bangladesh';
console.log(glass);
console.log(keys);
console.log(values);
console.log(entries_paris);

delete glass.name
                                                                    
const person = {};
person["name"] = "John";
person["age"] = 30;
console.log(person);

// Dynamic property name
const propertyName = "address";
person[propertyName] = "123 Main St";
console.log(person);



