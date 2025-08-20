class Solution {
    upperBound(nums, x) {
      const n = nums.length;
      let low = 0,
        high = n - 1;
      let ans = n;
  
      while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        // maybe an answer
        if (nums[mid] > x) {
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

  const obj = new Solution();
    const nums = [1, 2, 8, 10, 10, 12, 19];
    const x = 5;
    const result = obj.upperBound(nums, x);
    console.log(result); // Output: 3
    // Explanation: The upper bound of 5 is at index 3, where the value is 8.
    // The function returns the index of the first element that is greater than x.
    // The time complexity of this binary search algorithm is O(log n), where n is the size of the array nums.
// // The function uses binary search to find the upper bound of x in the sorted array nums.
// // The upper bound is the index of the first element that is greater than x.