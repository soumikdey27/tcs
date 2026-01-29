// 1. Take user input
let num = parseInt(prompt("Enter a number:"));

let originalNum = num;
let reversedNum = 0;

// 2. Reverse the number mathematically
while (num > 0) {
  let digit = num % 10;
  reversedNum = reversedNum * 10 + digit;

  // JS doesn't have //, so we use Math.floor to get integer division
  num = Math.floor(num / 10);
}

// 3. Compare and print
if (originalNum === reversedNum) {
  console.log(`${originalNum} is a Palindrome.`);
} else {
  console.log(`${originalNum} is not a Palindrome.`);
}
