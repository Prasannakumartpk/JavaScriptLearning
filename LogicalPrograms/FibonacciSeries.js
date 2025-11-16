function generateFibonacci(n){
    let feb=[0,1];
    for(let i=2; i<n; i++){
        feb[i] = feb[i-1] + feb[i-2];
    }
    return feb.slice(0,n)
}
console.log(generateFibonacci(10));