function generateBinaryStrings(n) {
  const result = [];

  function generate(current) {
    if (current.length === n) {
      result.push(current);
      return;
    }
    generate(current + '0');
    generate(current + '1');
  }

  generate('');
  return result;
}

// Example: generate all binary strings of length 3
console.log(generateBinaryStrings(3));
// Output: [ '000', '001', '010', '011', '100', '101', '110', '111' ]
// Explanation: The function generates all binary strings of length n using recursion.
// Note: The function uses a helper function `generate` to build the binary strings recursively.
// Note: The base case is when the current string reaches the desired length n, at which point it is added to the result array.
// Note: The function starts with an empty string and appends '0' or '1' at each recursive call.
// Note: The function returns an array containing all generated binary strings.
// Note: The function can be used to generate binary strings of any length n.