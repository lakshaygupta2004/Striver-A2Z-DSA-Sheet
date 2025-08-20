class Solution {
    search(nums, k) {
      let left = 0;
      let right = nums.length - 1;
  
      while (left <= right) {
        const mid = Math.floor((left + right) / 2);
  
        // Check if mid is the target
        if (nums[mid] === k) {
          return mid;
        }
  
        // Check if the left side is sorted
        if (nums[left] <= nums[mid]) {
          // Target is in the left sorted part
          if (nums[left] <= k && k < nums[mid]) {
            right = mid - 1;
          } else {
            left = mid + 1;
          }
        } else {
          // Right side is sorted
          // Target is in the right sorted part
          if (nums[mid] <= k && k <= nums[right]) {
            left = mid + 1;
          } else {
            right = mid - 1;
          }
        }
      }
  
      // Target was not found
      return -1;
    }
  }

  
// Example usage:
const nums = [4, 5, 6, 7, 0, 1, 2];
const k = 0;
const solution = new Solution();
const index = solution.search(nums, k);
console.log(`The target ${k} is found at index ${index}.`); // Output: The target 0 is found at index 4.
// Explanation: The function uses binary search to find the target in the rotated sorted array nums.
// It checks if the left or right side of the array is sorted and narrows down the search space accordingly.
// If the target is found, it returns the index; otherwise, it returns -1.
// The time complexity is O(log n) in the average case, and O(n) in the worst case (if the array is not rotated).
// The space complexity is O(1) since we are using a constant amount of extra space.