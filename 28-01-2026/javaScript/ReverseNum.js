// 1. Take input
let num = parseInt(prompt("Enter a number to reverse:"));
let originalNum = num;

// Handle negative sign for the math logic
const isNegative = num < 0;
num = Math.abs(num);

let reversedNum = 0;

// 2. Loop until all digits are processed
while (num !== 0) {
  let lastDigit = num % 10;
  reversedNum = reversedNum * 10 + lastDigit;

  // Use Math.floor to mimic Python's // floor division
  num = Math.floor(num / 10);
}

// 3. Restore negative sign if needed
if (isNegative) {
  reversedNum = -reversedNum;
}

console.log(`Reversed Number: ${reversedNum}`);
