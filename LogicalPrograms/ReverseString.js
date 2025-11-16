function reverseString1(str){
    return str.split('').reverse().join('');
}
console.log(reverseString1("Prasannakumar"));

function reverseString2(str){
    let reversed = "";
    for(let i=str.length - 1; i>=0; i--){
        reversed += str[i];
    }
    return reversed;
}
console.log(reverseString2(`"Sarika""Prasanna"`));