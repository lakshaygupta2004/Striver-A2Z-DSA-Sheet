var myAtoi = function (s) {
    const INT_MIN = -Math.pow(2, 31);
    const INT_MAX = Math.pow(2, 31) - 1;
    let i = 0, n = s.length;
    let result = 0;
    let sign = 1;

    // 1. Skip whitespace
    while (i < n && s[i] === ' ') {
        i++;
    }

    // 2. Check sign
    if (i < n && (s[i] === '+' || s[i] === '-')) {
        sign = s[i] === '-' ? -1 : 1;
        i++;
    }

    // 3. Convert number
    while (i < n && s[i] >= '0' && s[i] <= '9') {
        result = result * 10 + (s[i].charCodeAt(0) - '0'.charCodeAt(0));

        // Check for overflow and clamp
        if (sign === 1 && result > INT_MAX) {
            return INT_MAX;
        }
        if (sign === -1 && -result < INT_MIN) {
            return INT_MIN;
        }
        i++;
    }

    return result * sign;
};



// Example usage
const input = "   -42";
const output = myAtoi(input);
console.log(output); // Output: -42
// Explanation: The function converts a string to an integer, handling leading whitespace, optional sign, and digit characters.
// Note: The function returns 0 if the string does not contain a valid integer representation.
// Note: The function clamps the result to the 32-bit signed integer range.
// Note: The function stops parsing at the first non-digit character after the optional sign.
// Note: The function does not handle non-numeric characters or invalid formats.
// Note: The function assumes that the input string is well-formed and does not contain leading zeros or invalid characters.