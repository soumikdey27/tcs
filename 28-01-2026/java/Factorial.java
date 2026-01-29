import java.util.Scanner;


public class Factorial{
  public static long factorial(int n){
    if (n < 0) {
      return -1;
    }

    long fact = 1;
    for (int i = 1; i <= n; i++){
      fact *= i;
    }
    return fact;
  }

  public static void main(String[] args) {
    Scanner scanner = new Scanner(System.in);
    System.out.print("Enter a number: ");
    int num = scanner.nextInt();
    System.out.println("Factorial of " + num + " is : " + factorial(num));

    scanner.close();
  }
}