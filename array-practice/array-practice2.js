// Find the length of an array
let fruits = ["apple", "banana", "mango"];
console.log(fruits.length);

// Update the second element to "grape"
fruits[1]= "grape";
console.log(fruits);

// Add "orange" at the end of the array
fruits.push("orange");
console.log(fruits);

// Remove the last element from the array
fruits.pop();
console.log(fruits);

// Convert array of strings to uppercase
let fruitUpper = fruits.map(fruit => fruit.toUpperCase());
console.log(fruitUpper);


// Double every element in the array
let doubled = numbers.map(num => num*2);
console.log(doubled);

// Filter out numbers greater than 10
let fil = numbers.filter(num => num > 3);
console.log(fil);

// Find the sum of all numbers using .reduce()
let sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(sum);

// Remove duplicates from an array
let duplicates = [1, 2, 2, 3, 4, 4, 5];

let removeDup = [...new Set(duplicates)];
console.log(removeDup);
