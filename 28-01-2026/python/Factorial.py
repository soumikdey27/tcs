def factorial(n):
    # 1. Handle negative numbers
    if n < 0:
        return -1
    
    fact = 1
    # 2. Loop from 1 up to n (range is exclusive of the stop value)
    for i in range(1, n + 1):
        fact *= i
        
    return fact

# 3. Main execution
num = int(input("Enter a number: "))
print(f"Factorial of {num} is : {factorial(num)}")
