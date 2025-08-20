var myPow = function (x, n) {
    if (n === 0) return 1; // Any number to the power of 0 is 1  
    else if (n < 0) return 1 / Math.pow(x, -n); // If n is negative, calculate the positive power and take the reciprocal 
    else return Math.pow(x, n);
};



// Example usage
const x = 2.00000;
const n = 10;
const result = myPow(x, n);
console.log(result); // Output: 1024.00000
// Explanation: The function calculates x raised to the power of n using the built-in Math.pow function.
// Note: The function handles both positive and negative powers.
// Note: The function returns 1 for any number raised to the power of 0.
// Note: The function uses the built-in Math.pow function for the calculation.
// Note: The function assumes that the input x is a valid number and n is an integer.
// Note: The function does not handle edge cases like NaN or Infinity.