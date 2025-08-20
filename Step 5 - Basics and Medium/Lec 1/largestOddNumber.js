var largestOddNumber = function (num) {
    for (let i = num.length - 1; i >= 0; i--) {
    if (parseInt(num[i]) % 2 === 1) {
      return num.slice(0, i + 1);
    }
  }
  return '';
};


// Example usage:
const input = "1234567890";
const output = largestOddNumber(input);
console.log(output); // Output: "123456789"
// Explanation: The largest odd number is "123456789", which is the longest prefix of the input string that ends with an odd digit.
// Note: If there are no odd digits, the output will be an empty string.