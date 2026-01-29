# 1. Take user input
num = int(input("Enter a number: "))
original_num = num

# 2. Handle negative numbers
num = abs(num)
sum_digits = 0

# 3. Extract digits and add to sum
while num > 0:
    sum_digits += num % 10
    num //= 10  # // is required for integer division in Python

print(f"Sum of digits of {original_num} is: {sum_digits}")
