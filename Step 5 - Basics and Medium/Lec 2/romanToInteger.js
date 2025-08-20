var romanToInt = function (s) {
    const values = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000,
    };

    let total = 0;
    for (let i = 0; i < s.length; i++) {
        const currentVal = values[s[i]];
        const nextVal = values[s[i + 1]];

        if (nextVal && nextVal > currentVal) {
            total -= currentVal; // subtract if next is larger (subtractive notation)
        } else {
            total += currentVal; // add otherwise
        }
    }

    return total;
};


// Example usage:
const input = "MCMXCIV"; // Roman numeral
const output = romanToInt(input);
console.log(output); // Output: 1994
// Explanation: M (1000) + CM (900) + XC (90) + IV (4) = 1994
// Note: The function converts the Roman numeral to an integer by iterating through the string and applying the rules of Roman numeral notation.
// The output will be the integer value of the Roman numeral.
// Note: If the input is not a valid Roman numeral, the output may not be meaningful.
