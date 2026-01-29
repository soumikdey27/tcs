function isPrime(n) {
  // 1. Handle numbers less than or equal to 1
  if (n <= 1) return false;

  // 2. Loop from 2 up to sqrt(n)
  // We use Math.sqrt(n) and a standard for-loop
  const limit = Math.sqrt(n);
  for (let i = 2; i <= limit; i++) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}

// 3. Main execution (Example usage)
const num = 29; // You can change this or use prompt() in a browser
if (isPrime(num)) {
  console.log(`${num} is a prime number.`);
} else {
  console.log(`${num} is not a prime number.`);
}
