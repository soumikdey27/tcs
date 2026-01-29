# 1. Take user input
# You can prompt three times or take them all at once
print("Enter three numbers: ")
a = int(input())
b = int(input())
c = int(input())

# 2. Comparison logic (using if-elif-else ladder)
if a >= b and a >= c:
    print(f"{a} is the largest.")
elif b >= a and b >= c:
    print(f"{b} is the largest.")
else:
    print(f"{c} is the largest.")
