var frequencySort = function (s) {
    const freqMap = new Map();

    // Count frequency of each character
    for (const ch of s) {
        freqMap.set(ch, (freqMap.get(ch) || 0) + 1);
    }

    // Convert map to array and sort by decreasing frequency
    const sortedChars = [...freqMap.entries()].sort((a, b) => b[1] - a[1]);

    // Build result string
    let result = '';
    for (const [char, count] of sortedChars) {
        result += char.repeat(count);
    }

    return result;
};



// Example usage:
const input = "tree";
const output = frequencySort(input);
console.log(output); // Output: "eetr" or "eert"
// Explanation: The characters 'e' and 't' appear most frequently, so they come first in the sorted string.
// Note: The order of characters with the same frequency may vary.
// Note: The function assumes that the input string contains only lowercase letters.
// Note: The function is case-sensitive and does not handle special characters or spaces.
// Note: The function does not modify the original string and returns a new sorted string.