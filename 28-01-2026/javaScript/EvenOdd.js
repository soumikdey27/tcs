// 1. Take input and convert to integer
const num = parseInt(prompt("Enter a number:"));

// 2. Check the remainder
if (num % 2 === 0) {
    console.log(`${num} is Even.`);
} else {
    console.log(`${num} is Odd.`);
}