class Teacher{
    constructor(name,subject){
        this.name = name;
        this.subject = subject;
    }
    lecture(){
        console.log('HE is teaching BIOLODY');
    }
}
const tapan = new Teacher('Tapan Sir','Biology');
console.log(tapan);
const Rashid = new Teacher('Rashid Sir','Biology');
console.log(Rashid);