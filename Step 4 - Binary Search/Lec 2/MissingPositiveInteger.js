var findKthPositive = function (arr, k) {
    const n = arr.length;
    let low = 0, high = n - 1;
    while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        let missing = arr[mid] - (mid + 1);
        if (missing < k) {
            low = mid + 1;
        }
        else {
            high = mid - 1;
        }
    }
    return k + high + 1;
};


// Example usage:
const arr = [2, 3, 4, 7, 11];
const k = 5;
const result = findKthPositive(arr, k);
console.log(result); // Output: 9 (the 5th missing positive integer)
// Example usage with different array and k values:
const arr2 = [1, 2, 3, 4];
const k2 = 2;
const result2 = findKthPositive(arr2, k2);
console.log(result2); // Output: 6 (the 2nd missing positive integer)