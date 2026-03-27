const lyrics = 'tumi amar emon i ekjon jare ekjonomeo valobeshe vorlo na emon';
const parts = lyrics.split(' ');//for each word
const parts2 = lyrics.split('');//for each letter
// const parts3 = lyrics.split(':');
const parts3 = lyrics.slice(2,4);
const parts4 = lyrics.substring(2,4);
console.log(parts);
console.log(parts2);
console.log(parts3);
console.log(parts4);