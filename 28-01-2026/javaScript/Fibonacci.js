// 1. Take input and convert to integer
const terms = parseInt(
  prompt("Enter the number of terms for Fibonacci series: "),
);

let n1 = 0,
  n2 = 1;
let result = "";

// 2. Loop through the number of terms
for (let i = 0; i < terms; i++) {
  result += n1 + " ";

  // 3. Update values (The JS way to swap/update)
  let nextTerm = n1 + n2;
  n1 = n2;
  n2 = nextTerm;
}

console.log(result);
