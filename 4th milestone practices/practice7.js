var signal = "yellow";
switch(signal){

    case "red":
    console.log("the road is denger");
    break;

    case "yellow":
        console.log("You should stop");
        break;

    case "green":
        console.log("You should cross the road");
        break;    

    default:
        console.log("Invalid signal!"); // This is executed if signal doesn't match any case
        break;
}