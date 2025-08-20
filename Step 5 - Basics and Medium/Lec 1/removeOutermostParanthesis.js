var removeOuterParentheses = function (s) {
    let result = '';
    let openCount = 0;

    for (let char of s) {
        if (char === '(') {
            if (openCount > 0) result += char; // add only if not the outermost '('
            openCount++;
        } else if (char === ')') {
            openCount--;
            if (openCount > 0) result += char; // add only if not the outermost ')'
        }
    }

    return result;
};


// Example usage:
const input = "(()())(())";
const output = removeOuterParentheses(input);
console.log(output); // Output: "()()()"
// Explanation: The outermost parentheses are removed, resulting in "()()()".