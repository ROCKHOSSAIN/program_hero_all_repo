function reverseword(str){
const word = str.split(' ');
const result = [];
for(let i=word.length-1;i>=0;i--){
    const element = word[i];
    result.push(element);

}
console.log(result);
}
const string = 'I am a good boy';
console.log(string);
 reverseword(string);
