function sumLoop(n) {
  // Step 1: Start with sum = 0
    let sum = 0; 
  // Step 2: Go from 1 to n
  for (let i = 1; i <= n; i++) {
    sum += i; // Add current number to sum
  }
  // Step 3: Return the total sum
  return sum;
}
console.log(sumLoop(5)); // Output: 15