import java.util.Scanner;

public class ReverseNum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number to reverse: ");
        int num = sc.nextInt();
        
        int reversed = 0;

        // Loop runs until all digits are processed
        while (num != 0) {
            int lastDigit = num % 10;          // Extract last digit
            reversed = reversed * 10 + lastDigit; // Shift digits and add
            num /= 10;                         // Remove last digit
        }

        System.out.println("Reversed Number: " + reversed);
        sc.close();
    }
}