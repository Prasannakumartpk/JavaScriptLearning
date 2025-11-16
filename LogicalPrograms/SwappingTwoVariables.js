let a=10, b=20;
let temp=a; 
a=b;
b=temp;
console.log('Using 3rd Variable : ' + a,b);

a= a+b;
b=a-b;
a=a-b;
console.log('Using Arthematic Operator : ' + a,b);

[a,b] = [b,a]
console.log('Using Array : ' + a,b);


