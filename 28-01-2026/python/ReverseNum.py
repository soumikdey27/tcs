# 1. Take input
num = int(input("Enter a number to reverse: "))
original_num = num

# Handle negative sign for the math logic
is_negative = num < 0
num = abs(num)

reversed_num = 0

# 2. Loop until all digits are processed
while num != 0:
    last_digit = num % 10
    reversed_num = (reversed_num * 10) + last_digit
    num //= 10  # Floor division is required in Python

# 3. Restore negative sign if needed
if is_negative:
    reversed_num = -reversed_num

print(f"Reversed Number: {reversed_num}")
