class Solution {
    findMin(arr) {
       let low = 0, high = arr.length - 1;
    let ans = Infinity;
    while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        
        //search space is already sorted
        //then arr[low] will always be
        //the minimum in that search space:
        if (arr[low] <= arr[high]) {
            ans = Math.min(ans, arr[low]);
            break;
        }
        
        // If left part is sorted:
        if (arr[low] <= arr[mid]) {
            // Keep the minimum:
            ans = Math.min(ans, arr[low]);

            // Eliminate left half:
            low = mid + 1;
        } else { // If right part is sorted:
            // Keep the minimum:
            ans = Math.min(ans, arr[mid]);

            // Eliminate right half:
            high = mid - 1;
        }
    }
    return ans;
    }
}


// Example usage:
const arr = [4, 5, 6, 7, 0, 1, 2];
const solution = new Solution();
const minElement = solution.findMin(arr);
console.log(`The minimum element in the rotated sorted array is ${minElement}.`); // Output: The minimum element in the rotated sorted array is 0.
// Explanation: The function uses binary search to find the minimum element in the rotated sorted array arr.
// It checks if the left or right side of the array is sorted and narrows down the search space accordingly.
// If the minimum element is found, it returns the value; otherwise, it returns Infinity.
// The time complexity is O(log n) in the average case, and O(n) in the worst case (if the array is not rotated).
// The space complexity is O(1) since we are using a constant amount of extra space.