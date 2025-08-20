class Solution {

    countDigit(n) {
        if (n == 0) console.log("There is no leading zeroes in " + n);
        else if (n <= 9) console.log("There is Only 1 digit in " + n);
        else console.log("There are " + n.toString().length + " digits in " + n);
    }


    reverseNumber(n) {
        let reversedNumber = 0;

        for (let i = n.toString().length; i >= 0; i++){
            reversedNumber = n[i];
        }
        console.log("Reverse of " + n + " is " + reversedNumber);
    }


    isPalindrome(n) {
        let num = n.toString();
        let left = 0;
        let right = num.length - 1;
    
        while (left < right) {
          if (num[left] !== num[right]) {
            return false; // Not a palindrome
          }
          left++;
          right--;
        }
        return true; // Is a palindrome
      }


      GCD(n1, n2) {
        let gcd;
        for(let i = 1; i <= n1 && i <= n2; i++){
            if(n1 % i == 0 && n2 % i == 0) gcd = i;
        }
        return gcd;
    }


    isArmstrong(n) {
        let temp = n;
        let sum = 0;

        while(temp > 0){
            let remainder = temp % 10;

            sum += remainder * remainder * remainder;

            temp = parseInt(temp / 10);
        }
        if (sum == n) return true;
        else return false;
    }


    divisors(n) {
        let arr = [];
        for (let i = 1; i <= n; i++){
            if(n % i == 0){
                arr.push(i);
            }
        }
        return arr;
    }


    isPrime(n) {
        //your code goes here
        let isPrime = true;
    
        if (n > 1) {
          for (let i = 2; i <= n / 2; i++) {
            if (n % i == 0) {
              isPrime = false;
              break;
            }
          }
        }
        return isPrime;
      }
}

const solution = new Solution();

// Example usage:
solution.countDigit(12345); // Output: There are 5 digits in 12345
solution.countDigit(0); // Output: There is no leading zeroes in 0
solution.countDigit(5); // Output: There is Only 1 digit in 5


solution.reverseNumber(12345); // Output: Reverse of 12345 is 54321


solution.isPalindrome(12321); // Output: true
solution.isPalindrome(12345); // Output: false


solution.GCD(12, 18); // Output: 6


solution.isArmstrong(153); // Output: true
solution.isArmstrong(123); // Output: false


solution.divisors(12); // Output: [1, 2, 3, 4, 6, 12]


solution.isPrime(7); // Output: true
solution.isPrime(10); // Output: false