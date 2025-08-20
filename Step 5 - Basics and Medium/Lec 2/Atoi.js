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


// Example usage:
const input = "   -42";
const output = myAtoi(input);
console.log(output); // Output: -42
// Explanation: The leading whitespace is ignored, and the number is parsed as -42.
// Note: If the number exceeds the 32-bit signed integer range, it is clamped to the range [-2^31, 2^31 - 1].
// Note: The function handles leading and trailing whitespace, as well as optional '+' or '-' signs.
// Note: The function returns the parsed integer value, which is -42 in this case.
// Note: If the input string does not contain a valid integer, the function returns 0.