let a = 10,
  b = 20;
console.log(`Before Swap: a = ${a}, b = ${b}`);

// Destructuring assignment (Swap)
[a, b] = [b, a];

console.log(`After Swap: a = ${a}, b = ${b}`);
