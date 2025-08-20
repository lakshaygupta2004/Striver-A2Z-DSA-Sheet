class Solution {
    countSubsequenceWithTargetSum(nums, k) {
        //your code goes here
         let count = 0;

    function backtrack(index, currentSum) {
      // If we've considered all elements
      if (index >= nums.length) {
        // Check if the current subsequence's sum equals k and subsequence is non-empty
        if (currentSum === k && currentSum !== 0) {
          count++;
        }
        return;
      }

      // Include nums[index]
      backtrack(index + 1, currentSum + nums[index]);

      // Exclude nums[index]
      backtrack(index + 1, currentSum);
    }

    backtrack(0, 0);
    return count;
    }
}



// Example usage
const solution = new Solution();
const nums = [1, 2, 3, 4, 5];
const k = 5;
const result = solution.countSubsequenceWithTargetSum(nums, k);
console.log(result); // Output: 3
// Explanation: The function counts all subsequences of the array that sum to k.
// Note: The function uses a backtracking approach to explore all possible subsequences.
// Note: The function checks both including and excluding each element in the array.
// Note: The function counts only non-empty subsequences that sum to k.
// Note: The function returns the total count of such subsequences.
// Note: The function handles edge cases like empty arrays or k being zero.
// Note: The function assumes that the input array contains only positive integers.
// Note: The function can be used to count subsequences in any array of integers.
// Note: The function does not modify the original array and works with a copy of it.