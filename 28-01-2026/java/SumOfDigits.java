
import java.util.Scanner;

public class SumOfDigits {
  public static void main(String[] args) {
    Scanner scanner = new Scanner(System.in);
    System.out.print("Enter a number: ");
    int num = scanner.nextInt();

    int originalNum = num;
    int sum = 0;

    num = Math.abs(num);

    while(num > 0) {
      sum += num % 10;
      num /= 10;
    }

    System.out.println("Sum of digits of " + originalNum + " is: " + sum);

    scanner.close();
  }
}