class Solution {
    search(nums, target) {
        let n = nums.length; // size of the array
    let low = 0, high = n - 1;

    // Perform the steps:
    while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        if (nums[mid] === target) return mid;
        else if (target > nums[mid]) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
    }
}


// Example usage:
const nums = [1, 2, 8, 10, 10, 12, 19];
const target = 5;
const solution = new Solution();
const result = solution.search(nums, target);
console.log(result); // Output: -1
// Explanation: The target 5 is not present in the array, so the function returns -1.
// The function uses binary search to find the target in the sorted array nums.
// If the target is found, it returns the index; otherwise, it returns -1.
// The time complexity of this binary search algorithm is O(log n), where n is the size of the array nums.