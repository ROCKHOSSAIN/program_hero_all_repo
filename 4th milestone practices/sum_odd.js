//1st way
// function findOddSum(num) {
//     const oddNumbers = [];
//     var sum = 0;
//     for (var i = 0; i < num.length; i++) {
//         if (num[i] % 2 !== 0) {
//             console.log("At index :", i, "Values :", num[i]);
//             oddNumbers.push(num[i]);
//             sum = sum + num[i];
//         }
//     }
//     console.log("Total Sum of Odd Numbers:", sum);
//     return oddNumbers;
// }

// const arr = [13, 20, 30, 41, 59, 62, 17, 28];
// var odd = findOddSum(arr);
// console.log("ODD ARRAY's:", odd);

//2nd way
function findOddSum(num) {
    const oddNumbers = [];//value unlimited i can enter
    var sum = 0;
    for (var i = 0; i < num.length; i++) {
        if (num[i] % 2 !== 0) {
            console.log("At index:", i, "Value:", num[i]);
            oddNumbers.push(num[i]);
            sum = sum + num[i];
        }
    }
    return {
        sum: sum,
        oddArray: oddNumbers
    };
}

const arr = [13, 20, 30, 41, 59, 62, 17, 28];
var result = findOddSum(arr);
console.log("Total Sum of Odd Numbers:", result.sum);
console.log("ODD ARRAY's:", result.oddArray);
