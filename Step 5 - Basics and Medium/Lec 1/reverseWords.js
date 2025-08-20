var reverseWords = function (s) {
    // Trim leading/trailing spaces, split by one or more spaces, filter out empty results
    const words = s.trim().split(/\s+/);
    // Reverse the array and join with a single space
    return words.reverse().join(' ');
};


// Example usage:
const input = "  Hello World!  ";
const output = reverseWords(input);
console.log(output); // Output: "World! Hello"
// Explanation: The words are reversed, and leading/trailing spaces are removed.