// Exercise 1
const gretter = (myArray, counter) => {
    const greetText = "Hello";

    for (let index = 0; index < myArray.length; index++) {
        console.log(`${greetText}${myArray[index]}`);
    }
};
gretter(['Randy Savage', 'Ric Flair', 'Hulk Hogan'], 3);

// Exercise 2
const capitalize = (str) => {
    const [first, ...rest] = str;
    return first.toUpperCase() + rest.join('');
};

console.log(capitalize('fooBar'));
console.log(capitalize('nodeJs'));

// Exercise 3
const colors = ['red', 'green', 'blue'];

const capitalizedColors = Array.prototype.map.call(colors, color =>
    color.charAt(0).toUpperCase() + color.slice(1)
);

console.log(capitalizedColors);

// Exercise 4
const values = [1, 60, 34, 30, 20, 5];

const filterLessThan20 = Array.prototype.filter.call(values, value => value < 20);

console.log(filterLessThan20);

// Exercise 5
const array = [1, 2, 3, 4];

const calculateSum = array.reduce((acc, currentValue) => acc + currentValue, 0);

const calculateProduct = array.reduce((acc, currentValue) => acc * currentValue, 1);

console.log(calculateSum);
console.log(calculateProduct);

// Exercise 6
// car class
class Car {
    constructor(model, year) {
        this.model = model;
        this.year = year;
    }

    details() {
        return `Model: ${this.model} Engine ${this.year}`;
    }
}

// sedan class
class Sedan extends Car {
    constructor(model, year, balance) {
        super(model, year); // Calling the parent constructor with model and year
        this.balance = balance;
    }

    info() {
        return `${this.model} has a balance of $${this.balance.toFixed(2)}`;
    }
}

const car2 = new Car('Pontiac Firebird', 1976);
console.log(car2.details()); // Output: Model: Pontiac Firebird Engine 1976

const sedan = new Sedan('Volvo SD', 2018, 30000);
console.log(sedan.info()); // Output: Volvo SD has a balance of $30000.00


