var rotateString = function (s, goal) {
    if (s.length !== goal.length) return false;
    return (s + s).includes(goal);
};


// Example usage:
const s = "abcde";
const goal = "cdeab";
const result = rotateString(s, goal);
console.log(result); // Output: true
// Explanation: The string "abcde" can be rotated to form "cdeab" by moving the first two characters to the end.
// Note: If the strings are not of the same length or cannot be rotated to match, the output will be false.