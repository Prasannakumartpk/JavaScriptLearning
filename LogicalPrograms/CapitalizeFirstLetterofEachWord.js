let str = "this is prasanna kumar";
let result = str.split(' ')
.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
console.log(result);

var a=10;
console.log(++a);
console.log(a++);
console.log(a);

/* Split the string into words
"this is prasanna kumar".split(" ")
→ ["this", "is", "prasanna", "kumar"]

Capitalize the first letter of each word

Take first character: word.charAt(0) → "t"

Convert to uppercase: "t".toUpperCase() → "T"

Add the rest of the word: word.slice(1) → "his"

Combined → "This"

Apply the transformation for all words using map()
→ ["This", "Is", "Prasanna", "Kumar"]

Join words back into a string
["This", "Is", "Prasanna", "Kumar"].join(" ")
→ "This Is Prasanna Kumar" */

