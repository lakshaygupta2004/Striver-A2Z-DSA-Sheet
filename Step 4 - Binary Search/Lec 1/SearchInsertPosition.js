class Solution {
    searchInsert(nums, target) {
       const n = nums.length;
    let low = 0,
    high = n - 1;
    let ans = n;

    while (low <= high) {
      let mid = Math.floor((low + high) / 2);
      // maybe an answer
      if (nums[mid] >= target) {
        ans = mid;
        // look for smaller index on the left
        high = mid - 1;
      } else {
        low = mid + 1; // look on the right
      }
    }
    return ans;
    }
}


// Example usage:

const nums = [1, 2, 8, 10, 10, 12, 19];
const target = 5;
const solution = new Solution();
const result = solution.searchInsert(nums, target);
console.log(result); // Output: 3
// Explanation: The target 5 should be inserted at index 3, where the value is 8.
// The function returns the index where the target should be inserted to maintain the sorted order of the array nums.
// The time complexity of this binary search algorithm is O(log n), where n is the size of the array nums.
// The function uses binary search to find the index where the target should be inserted in the sorted array nums.