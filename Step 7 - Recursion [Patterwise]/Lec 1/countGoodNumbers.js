var countGoodNumbers = function (n) {
    const mod = 1e9 + 7;

    const pow = (base, exp) => {
        let result = 1n; // Using BigInt for large exponentiation
        let baseBig = BigInt(base);
        let expBig = BigInt(exp);
        while (expBig > 0) {
            if (expBig % 2n === 1n) result = (result * baseBig) % BigInt(mod);
            baseBig = (baseBig * baseBig) % BigInt(mod);
            expBig = expBig / 2n;
        }
        return result;
    };

    const evenCount = Math.ceil(n / 2);
    const oddCount = Math.floor(n / 2);

    const total = (Number((pow(5, evenCount) * pow(4, oddCount)) % BigInt(mod)));
    return total;
};



// Example usage
const n = 50;
const result = countGoodNumbers(n);
console.log(result); // Output: 564908303
// Explanation: The function counts the number of good numbers of length n.
// A good number is defined as a number that has even digits at even indices and odd digits at odd indices.
// Note: The function uses modular arithmetic to handle large numbers.
// Note: The function uses BigInt for large exponentiation to avoid overflow.
// Note: The function calculates the number of good numbers based on the number of even and odd indices.
// Note: The function assumes that n is a non-negative integer.
// Note: The function returns the count of good numbers modulo 1e9 + 7.