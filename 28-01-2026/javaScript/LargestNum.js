// 1. Take user input
console.log("Enter three numbers:");
const a = parseInt(prompt("Enter first number:"));
const b = parseInt(prompt("Enter second number:"));
const c = parseInt(prompt("Enter third number:"));

// 2. Comparison logic
if (a >= b && a >= c) {
  console.log(`${a} is the largest.`);
} else if (b >= a && b >= c) {
  console.log(`${b} is the largest.`);
} else {
  console.log(`${c} is the largest.`);
}
