function countSubstrings(s) {
  const n = s.length;
  return (n * (n + 1)) / 2;
}

// Example usage:
const input = "abc";
const output = countSubstrings(input);
console.log(output); // Output: 6
// Explanation: The substrings are "a", "b", "c", "ab", "bc", and "abc".
// Note: The function counts all possible substrings of the input string.
// The formula (n * (n + 1)) / 2 calculates the total number of substrings in a string of length n.
// Note: The function assumes that the input string is non-empty.
// Note: The function does not handle special characters or spaces in the input string.
// Note: The function returns the total number of substrings, which is the sum of the lengths of all possible substrings.
// Note: The function does not check for duplicate substrings, as it counts all possible substrings regardless of uniqueness.