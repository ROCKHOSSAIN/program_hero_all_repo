function reversestring(text){
    let reserved = ' ';
    for(var i=text.length-1;i>=0;i--){
        const element = text[i];
        reserved = reserved + element;
        console.log(element,reserved);
    }
    return reserved;
}
var string= 'Alif Rocky Hossain';
var stringresult = reversestring(string);
 console.log(stringresult);
 