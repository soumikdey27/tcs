# 1. Take user input
num = int(input("Enter a number: "))

original_num = num
reversed_num = 0

# 2. Reverse the number mathematically
while num > 0:
    digit = num % 10
    reversed_num = (reversed_num * 10) + digit
    num //= 10  # Note: Use // for integer division in Python

# 3. Compare and print
if original_num == reversed_num:
    print(f"{original_num} is a Palindrome.")
else:
    print(f"{original_num} is not a Palindrome.")
