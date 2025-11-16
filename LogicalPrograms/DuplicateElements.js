const numbers = [1, 2, 3, 2, 4, 5, 3, 1, 6, 3];
const map = new Map();

for (let num of numbers) {
  map.set(num, (map.get(num) || 0) + 1);
}

console.log("Duplicate Numbers:");
for (let [key, value] of map) {
  if (value > 1) console.log(`${key}: ${value} times`);
}


const str = "Hi Hello Welcome Hi By Hello Hi";
const words = str.split(" ");
const wordMap = new Map();

for (const word of words) {
  wordMap.set(word, (wordMap.get(word) || 0) + 1)
}
for (const [key, value] of wordMap) {
  if (value > 1) console.log(`${key}: ${value} times`);
}