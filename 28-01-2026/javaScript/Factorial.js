function factorial(n) {
  // 1. Handle negative numbers
  if (n < 0) return -1;

  let fact = 1;
  // 2. Loop from 1 up to n
  for (let i = 1; i <= n; i++) {
    fact *= i;
  }

  return fact;
}

// 3. Main execution
const num = parseInt(prompt("Enter a number:"));
console.log(`Factorial of ${num} is : ${factorial(num)}`);
