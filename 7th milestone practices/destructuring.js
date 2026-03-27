const student ={
    name:'sayeb ali',
    age:32,
    movies:['king khan','dhakar mostan']

}
const [firstMovie,secondMovie] =student.movies//dan pashe array value dekthe chaile bam pashe o array akare hobe
const {name,age} = {name:'alu',age:14}
const {name,age} = {id:12,name:'alu',age}//zehetu object bam pashe theke only name and age nibe id nibe na ,obbject e index wise check kore na jeta pay oitai ney


const employee = {
    ide:'vs code',
    occupation:'developer',
    machine:'pc',
    language:['html','css','js'],
    spec:{
        height:66,
        weight:67,
        address:'komolapur',
        drink:'water'

    }
}
const {occupation,machine}=employee;
const {weight,address}=employee?.spec?.height;
const [language]=employee.language;