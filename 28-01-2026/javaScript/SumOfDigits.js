// 1. Take user input
let num = parseInt(prompt("Enter a number:"));
const originalNum = num;

// 2. Handle negative numbers
num = Math.abs(num);
let sumDigits = 0;

// 3. Extract digits and add to sum
while (num > 0) {
  sumDigits += num % 10;

  // Use Math.floor to simulate Python's // floor division
  num = Math.floor(num / 10);
}

console.log(`Sum of digits of ${originalNum} is: ${sumDigits}`);
