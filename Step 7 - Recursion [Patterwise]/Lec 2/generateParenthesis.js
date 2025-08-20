var generateParenthesis = function (n) {
    const result = [];

    function backtrack(s, openCount, closeCount) {
        if (s.length === 2 * n) {
            result.push(s);
            return;
        }
        if (openCount < n) {
            backtrack(s + '(', openCount + 1, closeCount);
        }
        if (closeCount < openCount) {
            backtrack(s + ')', openCount, closeCount + 1);
        }
    }

    backtrack('', 0, 0);
    return result;
};



// Example usage
const n = 3;
const output = generateParenthesis(n);
console.log(output); // Output: [ '((()))', '(()())', '(())()', '()(())', '()()()' ]
// Explanation: The function generates all combinations of well-formed parentheses for a given number n.
// Note: The function uses a backtracking approach to explore all possible combinations.
// Note: The base case is when the length of the string s reaches 2 * n, at which point it is added to the result array.
// Note: The function keeps track of the number of open and close parentheses used to ensure valid combinations.
// Note: The function starts with an empty string and appends '(' or ')' based on the counts of open and close parentheses.
// Note: The function returns an array containing all valid combinations of parentheses.