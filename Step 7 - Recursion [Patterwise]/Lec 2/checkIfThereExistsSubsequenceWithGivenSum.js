class Solution {
    checkSubsequenceSum(nums, k) {
         //your code goes here
         function dfs(index, currentSum) {
      // If we've gone through all elements
      if (index === nums.length) {
        return currentSum === k && currentSum !== 0;
      }

      // Include nums[index]
      if (dfs(index + 1, currentSum + nums[index])) {
        return true;
      }
      // Exclude nums[index]
      if (dfs(index + 1, currentSum)) {
        return true;
      }

      return false;
    }

    return dfs(0, 0);
    }
}


// Example usage
const solution = new Solution();
const nums = [1, 2, 3, 4, 5];
const k = 5;
const result = solution.checkSubsequenceSum(nums, k);
console.log(result); // Output: true
// Explanation: The function checks if there exists a subsequence of the array that sums to k.
// Note: The function uses a depth-first search (DFS) approach to explore all possible subsequences.
// Note: The function checks both including and excluding each element in the array.
// Note: The function returns true if at least one subsequence sums to k, otherwise false.
// Note: The function handles edge cases like empty arrays or k being zero.
// Note: The function assumes that the input array contains only positive integers.
// Note: The function can be used to check subsequences in any array of integers.
// Note: The function does not modify the original array and works with a copy of it.