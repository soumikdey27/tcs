# 1. Take input and convert to integer
terms = int(input("Enter the number of terms for Fibonacci series: "))

n1, n2 = 0, 1

# 2. Loop through the number of terms
for i in range(terms):
    print(n1, end=" ")
    
    # 3. Pythonic swap: update both values simultaneously
    n1, n2 = n2, n1 + n2
