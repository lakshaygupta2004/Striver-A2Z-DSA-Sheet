class Solution {
    findPeakElement(arr) {
     let n = arr.length; // Size of the array

    // Edge cases:
    if (n === 1) return 0;
    if (arr[0] > arr[1]) return 0;
    if (arr[n - 1] > arr[n - 2]) return n - 1;

    let low = 1, high = n - 2;
    while (low <= high) {
        let mid = Math.floor((low + high) / 2);

        // If arr[mid] is the peak:
        if (arr[mid - 1] < arr[mid] && arr[mid] > arr[mid + 1])
            return mid;

        // If we are in the left:
        if (arr[mid] > arr[mid - 1]) low = mid + 1;

        // If we are in the right:
        // Or, arr[mid] is a common point:
        else high = mid - 1;
    }
    // Dummy return statement
    return -1;
    }
}

// Example usage:
const arr = [1, 2, 3, 1];
const solution = new Solution();
const peakIndex = solution.findPeakElement(arr);
console.log(`The peak element is at index ${peakIndex}.`); // Output: The peak element is at index 2.
// Explanation: The function uses binary search to find the peak element in the array arr.
// It checks if the left or right side of the array is sorted and narrows down the search space accordingly.
// If the peak element is found, it returns the index; otherwise, it returns -1.
// The time complexity is O(log n) in the average case, and O(n) in the worst case (if the array is not sorted).
// The space complexity is O(1) since we are using a constant amount of extra space.
// The peak element is defined as an element that is greater than its neighbors.