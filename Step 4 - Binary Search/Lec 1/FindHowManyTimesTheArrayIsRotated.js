class Solution {
    findKRotation(nums) {
      let low = 0,
        high = nums.length - 1;
      let ans = Infinity;
      let index = -1;
      while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        // If search space is already sorted,
        // then nums[low] will always be
        // the minimum in that search space:
        if (nums[low] <= nums[high]) {
          if (nums[low] < ans) {
            index = low;
            ans = nums[low];
          }
          break;
        }
  
        // If left part is sorted:
        if (nums[low] <= nums[mid]) {
          // Keep the minimum:
          if (nums[low] < ans) {
            index = low;
            ans = nums[low];
          }
  
          // Eliminate left half:
          low = mid + 1;
        } else {
          // If right part is sorted:
          // Keep the minimum:
          if (nums[mid] < ans) {
            index = mid;
            ans = nums[mid];
          }
  
          // Eliminate right half:
          high = mid - 1;
        }
      }
      return index;
    }
  }


// Example usage:
const nums = [4, 5, 6, 7, 0, 1, 2];
const solution = new Solution();
const rotationCount = solution.findKRotation(nums);
console.log(`The array is rotated ${rotationCount} times.`); // Output: The array is rotated 4 times.
// Explanation: The function uses binary search to find the number of times the sorted array nums is rotated.
// It checks if the left or right side of the array is sorted and narrows down the search space accordingly.
// If the minimum element is found, it returns the index; otherwise, it returns -1.
// The time complexity is O(log n) in the average case, and O(n) in the worst case (if the array is not rotated).
// The space complexity is O(1) since we are using a constant amount of extra space.