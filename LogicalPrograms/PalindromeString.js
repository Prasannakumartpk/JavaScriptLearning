function isPalindromeString1(str){
    let reversed = str.split('').reverse().join('');
    return str === reversed;
}
console.log(isPalindromeString1('madam'));
console.log(isPalindromeString1('Prasa'));

function isPalindromeString2(str){
    let reversed = '';
    for(let i=str.length-1; i>=0; i--){
        reversed += str[i];
    }
    return str === reversed;
}
console.log(isPalindromeString2('madam'));
console.log(isPalindromeString2('prasa'));

