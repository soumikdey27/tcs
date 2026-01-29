// 1. Take user input
let num = parseInt(prompt("Enter a number:"));

let temp = num;
let sumVal = 0;

// 2. Get number of digits
let digits = num.toString().length;

// 3. Process digits
while (temp > 0) {
    let lastDigit = temp % 10;
    // ** is the exponentiation operator in JS (ES6+)
    sumVal += lastDigit ** digits;
    
    // Use Math.floor to mimic integer division
    temp = Math.floor(temp / 10);
}

// 4. Compare and print
if (sumVal === num) {
    console.log(`${num} is an Armstrong number.`);
} else {
    console.log(`${num} is not an Armstrong number.`);
}
