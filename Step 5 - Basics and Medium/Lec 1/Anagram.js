var isAnagram = function (s, t) {
    if (s.length !== t.length) return false;

    const count = new Array(26).fill(0);
    const aCharCode = 'a'.charCodeAt(0);

    for (let i = 0; i < s.length; i++) {
        count[s.charCodeAt(i) - aCharCode]++;
        count[t.charCodeAt(i) - aCharCode]--;
    }

    return count.every(c => c === 0);
};


// Example usage:
const s = "anagram";
const t = "nagaram";
const result = isAnagram(s, t);
console.log(result); // Output: true
// Explanation: The string "anagram" can be rearranged to form "nagaram" by changing the order of the characters.
// Note: If the strings are not anagrams, the output will be false.
// Note: The function assumes that the input strings contain only lowercase letters.
// Note: The function is case-sensitive and does not handle special characters or spaces.
