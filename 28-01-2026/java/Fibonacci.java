import java.util.Scanner;

public class Fibonacci {
  public static void main(String[] args) {
    Scanner scanner = new  Scanner(System.in);
    System.out.print("Enter the number of terms for Fibonacci series: ");
    int terms = scanner.nextInt();
    int n1 = 0, n2 = 1;
    
    for (int  i = 1; i <= terms; i++) {
      System.err.print(n1 + " ");
      int nextTerm = n1 + n2;
      n1 = n2;
      n2 = nextTerm;
    }

    scanner.close();
  }
}