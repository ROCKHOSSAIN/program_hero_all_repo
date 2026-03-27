class person {
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    sleep(){
        console.log(`sleep now ${this.name}`)
    }
    activity(){
        this.sleep();
    }
}
const abul = new person('abul',30);
console.log(abul);
abul.sleep();
const bulbul = new person('bulbul',40);
bulbul.sleep();
