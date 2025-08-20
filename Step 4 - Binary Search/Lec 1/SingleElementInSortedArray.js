class Solution {
    singleNonDuplicate(nums) {
       let n = nums.length; // Size of the array
  
      // Edge cases:
      if (n === 1) return nums[0];
      if (nums[0] !== nums[1]) return nums[0];
      if (nums[n - 1] !== nums[n - 2]) return nums[n - 1];
  
      let low = 1, high = n - 2;
      while (low <= high) {
          let mid = Math.floor((low + high) / 2);
  
          // If arr[mid] is the single element:
          if (nums[mid] !== nums[mid + 1] && nums[mid] !== nums[mid - 1]) {
              return nums[mid];
          }
  
          // We are in the left:
          if ((mid % 2 === 1 && nums[mid] === nums[mid - 1])
              || (mid % 2 === 0 && nums[mid] === nums[mid + 1])) {
              // Eliminate the left half:
              low = mid + 1;
          }
          // We are in the right:
          else {
              // Eliminate the right half:
              high = mid - 1;
          }
      }
  
      // Dummy return statement:
      return -1;
    }
  }

// Example usage:
const nums = [1, 1, 2, 2, 3, 3, 4, 5, 5];
const solution = new Solution();
const singleElement = solution.singleNonDuplicate(nums);
console.log(`The single non-duplicate element is ${singleElement}.`); // Output: The single non-duplicate element is 4.
// Explanation: The function uses binary search to find the single non-duplicate element in the sorted array nums.
// It checks if the left or right side of the array is sorted and narrows down the search space accordingly.
// If the single element is found, it returns the value; otherwise, it returns -1.
// The time complexity is O(log n) in the average case, and O(n) in the worst case (if the array is not sorted).
// The space complexity is O(1) since we are using a constant amount of extra space.
