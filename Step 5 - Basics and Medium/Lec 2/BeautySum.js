var beautySum = function (s) {
    let totalBeautySum = 0;

    for (let i = 0; i < s.length; i++) {
        const freq = new Array(26).fill(0);
        for (let j = i; j < s.length; j++) {
            freq[s.charCodeAt(j) - 97]++; // Count character frequency
            const maxFreq = Math.max(...freq);
            const minFreq = Math.min(...freq.filter(f => f > 0));
            totalBeautySum += maxFreq - minFreq;
        }
    }

    return totalBeautySum;
};


// Example usage:
const input = "aabcb";
const output = beautySum(input);
console.log(output); // Output: 5
// Explanation: The beauty of the string "aabcb" is calculated as follows:
// - For the substring "a": beauty = 1 - 1 = 0
// - For the substring "aa": beauty = 2 - 2 = 0
// - For the substring "aab": beauty = 2 - 1 = 1

// - For the substring "aabc": beauty = 2 - 1 = 1
// - For the substring "aabcb": beauty = 2 - 1 = 1
// - For the substring "ab": beauty = 1 - 1 = 0
// - For the substring "abc": beauty = 1 - 1 = 0
// - For the substring "abcb": beauty = 2 - 1 = 1
// - For the substring "b": beauty = 1 - 1 = 0
// - For the substring "bc": beauty = 1 - 1 = 0
// - For the substring "bcb": beauty = 2 - 1 = 1
// - For the substring "c": beauty = 1 - 1 = 0
// The total beauty sum is 0 + 0 + 1 + 1 + 1 + 0 + 0 + 1 + 0 + 0 + 1 + 0 = 5.
// Note: The function assumes that the input string contains only lowercase letters.
// Note: The function does not handle special characters or spaces.
// Note: The function returns the total beauty sum, which is the sum of the beauty values of all substrings of the input string.
// Note: The function uses a nested loop to calculate the beauty of each substring, which may not be optimal for large strings.
// Note: The function uses a frequency array to count the occurrences of each character in the substring.
// Note: The function uses the ASCII value of 'a' (97) to calculate the index in the frequency array.
// Note: The function uses the Math.max and Math.min functions to find the maximum and minimum frequencies in the frequency array.
// Note: The function filters out zero frequencies when calculating the minimum frequency to avoid incorrect results.
// Note: The function uses the spread operator (...) to convert the frequency array into a list of arguments for Math.max and Math.min.
// Note: The function uses the charCodeAt method to get the ASCII value of a character in the string.