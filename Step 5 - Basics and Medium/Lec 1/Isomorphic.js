var isIsomorphic = function (s, t) {
    if (s.length !== t.length) return false;

    const mapping = new Map();
    const mappedChars = new Set();

    for (let i = 0; i < s.length; i++) {
        const sChar = s[i];
        const tChar = t[i];

        if (mapping.has(sChar)) {
            if (mapping.get(sChar) !== tChar) return false;
        } else {
            if (mappedChars.has(tChar)) return false; // tChar already mapped to another sChar
            mapping.set(sChar, tChar);
            mappedChars.add(tChar);
        }
    }
    return true;
};

// Example usage:
const s = "egg";
const t = "add";
const result = isIsomorphic(s, t);
console.log(result); // Output: true
// Explanation: The characters 'e' and 'g' in string s are mapped to 'a' and 'd' in string t, respectively.
// The mapping is consistent, so the strings are isomorphic.
// Note: If the strings are not isomorphic, the output will be false.