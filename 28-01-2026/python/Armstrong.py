# 1. Take user input and convert to integer
num = int(input("Enter a number: "))

temp = num
sum_val = 0

# 2. Get number of digits using len() on a string
digits = len(str(num))

# 3. Process digits
while temp > 0:
    last_digit = temp % 10
    sum_val += last_digit ** digits  # ** is the power operator in Python
    temp //= 10                      # // is floor division (removes decimal)

# 4. Compare and print
if sum_val == num:
    print(f"{num} is an Armstrong number.")
else:
    print(f"{num} is not an Armstrong number.")
