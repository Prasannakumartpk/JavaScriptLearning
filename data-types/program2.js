function convertStringToUpperCase(str){
    //Convert the string below to uppercase
    return str.toUpperCase();
}
console.log(`Upper Case: `+ convertStringToUpperCase("playwright test engineer"));

function lengthOfString(str){
    // Find the length of this string
    return str.length;
}
console.log(`Length: ${lengthOfString("Automation Engineer")}`);

function reverseString(str){
    //Reverse the string "playwright"
    return str.split("").reverse().join("");
}
console.log(`Convert String: `,reverseString("playwright"));

function templateLiterals(name){
    // Use template literals to print: "My name is <your name> and I love JS!"
    return `My name is ${name} and I love JS!`;
}
console.log(templateLiterals("Prasanna"));

function replaceWord(){
    let str = "Hello World";
    let result = str.replace("World", "JavaScript");
    console.log(result);
}
replaceWord();