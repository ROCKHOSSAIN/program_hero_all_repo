const address = {
    street: 10,
    society: "Earth Perfect",
};

function findAddress(obj) {
    const array = [];
    const properties = ['street', 'house', 'society'];

    for (const element of properties) {
        if (element in obj ) {
            array.push(obj[element]);
        } else {
            array.push("___");
        }
    }

    return array;
}

const result = findAddress(address);
console.log(result);


