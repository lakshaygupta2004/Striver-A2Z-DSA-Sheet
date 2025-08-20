var maxDepth = function (s) {
    let maxDepth = 0;
    let currentDepth = 0;

    for (const ch of s) {
        if (ch === '(') {
            currentDepth++; // Increase depth for '('
            maxDepth = Math.max(maxDepth, currentDepth);
        } else if (ch === ')') {
            currentDepth--; // Decrease depth for ')'
        }
    }

    return maxDepth;
};

// Example usage:
const input = "(1+(2*3)+((8)/4))+1";
const output = maxDepth(input);
console.log(output); // Output: 3
// Explanation: The maximum depth of nested parentheses is 3 in this case.
// Note: The function calculates the maximum depth of nested parentheses in the input string.
// Note: The function assumes that the input string is well-formed with balanced parentheses.
// Note: The function does not handle other characters in the string, only parentheses.
// Note: The function returns the maximum depth of nested parentheses, which is the highest level of nesting in the input string.