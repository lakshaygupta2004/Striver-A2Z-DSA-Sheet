var longestPalindrome = function (s) {
    if (s.length < 1) return "";

    let start = 0, end = 0;

    for (let i = 0; i < s.length; i++) {
        const len1 = expandFromCenter(s, i, i);       // odd length palindrome
        const len2 = expandFromCenter(s, i, i + 1);   // even length palindrome
        const len = Math.max(len1, len2);

        if (len > end - start) {
            start = i - Math.floor((len - 1) / 2);
            end = i + Math.floor(len / 2);
        }
    }

    return s.substring(start, end + 1);
}

function expandFromCenter(s, left, right) {
    while (left >= 0 && right < s.length && s[left] === s[right]) {
        left--;
        right++;
    }
    return right - left - 1; // length of the palindrome
};


// Example usage:
const input = "babad";
const output = longestPalindrome(input);
console.log(output); // Output: "bab" or "aba"
// Explanation: The longest palindromic substring is "bab" or "aba", both of which are valid outputs.
// Note: The function finds the longest palindromic substring in the input string.
// Note: The function uses a center expansion technique to find palindromes efficiently.
// Note: The function returns the longest palindromic substring, which is the longest sequence of characters that reads the same forwards and backwards.