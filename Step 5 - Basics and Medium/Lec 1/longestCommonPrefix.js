var longestCommonPrefix = function (strs) {
    if (strs.length === 0) return '';
    let prefix = strs[0];
    for (let i = 1; i < strs.length; i++) {
        while (strs[i].indexOf(prefix) !== 0) {
            prefix = prefix.slice(0, -1);
            if (prefix === '') return '';
        }
    }
    return prefix;
};


// Example usage:
const input = ["flower", "flow", "flight"];
const output = longestCommonPrefix(input);
console.log(output); // Output: "fl"
// Explanation: The longest common prefix among the strings is "fl".
// Note: If there is no common prefix, the output will be an empty string.