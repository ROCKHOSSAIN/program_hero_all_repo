const address = {
    street: 10,
    house: "15A",
    society: "Earth Perfect"
};

function findAddress(obj) {
    const streetName = obj.street || "__";
    const houseName = obj.house || "__";
    const societyName = obj.society || "__";

    return streetName + "," + houseName + "," + societyName;
}

const result = findAddress(address);
console.log(result);
