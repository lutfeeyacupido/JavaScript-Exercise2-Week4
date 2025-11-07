function sum(parameter) {
    if (typeof parameter !== "number" || parameter !== Math.floor(parameter)) {
        return "The value you entered was not a number";
    }
    let total = 0;
    for (let i = 0; i <= parameter; i++) {
        total += i;
    }
    return total;
}
console.log(sum("a"));

function factorial(parameter) {
    let result = 1;
    for (let i = parameter; i > 0; i--) { 
        result *= i;
    }
    console.log(result);
}
factorial(5);

function funkyMath() {
    const bob = arguments.length;
    if (bob === 2) {
        return arguments[1] - arguments[2];
    } else if (bob === 3) {
        return arguments[1] + arguments[2] + arguments[3];
    } else if (bob === 4) {
        const firstSum = arguments[1] + arguments[2];
        const secondSum = arguments[3] + arguments[4];
        return firstSum / secondSum;
    } else {
        return "Invalid. Numbers must bw 2, 3 or 4.";
    }
}
console.log(funkyMath(7, 9));
console.log(funkyMath(4, 8, 3));
console.log(funkyMath(10, 6, 9, 5));

let Array = [1, 2, 33, 45, 6, 44];
let oddArray = [];

for (let i = 0; i < Array.length; i++) {
    if (Array[i] % 2 !== 0) {
        oddArray.push(Array[i]);
    }
}

oddArray.sort(function (a, b) {
    return a - b;
});
console.log(oddArray);

let me = {
    firstName: "Lutfeeya",
    lastName: "Cupido",
    age: 23,
    favouriteColour: "green",
    dreamCar: "VW" ,
};

me.favouriteFood = "pasta";

delete me.age

for( key in me){console.log(key, ":", me[key])}