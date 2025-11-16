/*Count Occurrences of Each Character(Count how many times each character appears in a string.)
Step-by-Step Thinking:
Create an empty object {}.
Loop through string characters.
Increment frequency count for each char.
*/

function charCount(str){
    const count = {};
    for(let char of str){
        count[char] = (count[char] || 0) +1;
    }
    return count;
}
console.log(charCount('Hi Hello Welcome Hi By Hello Hi'));



