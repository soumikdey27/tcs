import math

def is_prime(n):
    # 1. Handle numbers less than or equal to 1
    if n <= 1:
        return False

    # 2. Loop from 2 up to sqrt(n)
    # range(start, stop) is exclusive of stop, so we add 1
    for i in range(2, int(math.sqrt(n)) + 1):
        if n % i == 0:
            return False
            
    return True

# 3. Main execution block
if __name__ == "__main__":
    num = int(input("Enter a number to check: "))

    if is_prime(num):
        print(f"{num} is a prime number.")
    else:
        print(f"{num} is not a prime number.")
