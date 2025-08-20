class Solution {
    NnumbersSum(N) {
        //your code goes here
        let sum = 0;
        for(let i = 1; i <= N; i++){
            sum += i;
        }
        return sum;
    }


    factorial(n) {
        let fact = 1;
        if (n > 0){
            for(let i = 1; i <= n; i++){
                fact *= i;
            }
        }
        return fact;
    }


    reverse(arr, n) {
        return arr.reverse();
    }


    palindromeCheck(s) {
        //your code goes here
        let left = 0;
        let right = s.length - 1;
        while (left < right) {
          if (s[left] !== s[right]) {
            return false; // Not a palindrome
          }
          left++;
          right--;
        }
        return true; // Is a palindrome
      }


      fib(n) {
        //your code goes here
        if (n <= 1) return n;
        let a = 0, b = 1, c;
        for (let i = 2; i <= n; i++) {
            c = a + b;
            a = b;
            b = c;
        }
        return c;
    }
}

const solution = new Solution();


console.log(solution.NnumbersSum(5)); // Output: 15


console.log(solution.factorial(5)); // Output: 120


console.log(solution.reverse([1, 2, 3, 4, 5], 5)); // Output: [5, 4, 3, 2, 1]
console.log(solution.reverse([1, 2, 3, 4, 5], 0)); // Output: [1, 2, 3, 4, 5]


console.log(solution.palindromeCheck("madam")); // Output: true
console.log(solution.palindromeCheck("hello")); // Output: false


console.log(solution.fib(5)); // Output: 5
console.log(solution.fib(10)); // Output: 55