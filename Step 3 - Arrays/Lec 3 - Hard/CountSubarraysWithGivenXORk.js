class Solution {
    subarraysWithXorK(nums, k) {
      const xorCount = new Map();
      let cumulativeXOR = 0;
      let count = 0;
  
      // Initialize with XOR = 0 to handle cases where cumulativeXOR equals K
      xorCount.set(0, 1);
  
      for (const num of nums) {
        cumulativeXOR ^= num; // Compute current cumulative XOR
  
        // Check if there is a previous cumulative XOR that matches the required value
        const requiredXOR = cumulativeXOR ^ k; // This is the XOR we're seeking
        count += xorCount.get(requiredXOR) || 0; // Add to count if found
  
        // Add/update the current cumulative XOR in the map
        if (xorCount.has(cumulativeXOR)) {
          xorCount.set(cumulativeXOR, xorCount.get(cumulativeXOR) + 1);
        } else {
          xorCount.set(cumulativeXOR, 1);
        }
      }
  
      return count;
    }
  }

  
// Example usage:
const nums = [4, 2, 2, 6, 4];
const k = 6;
const solution = new Solution();
const result = solution.subarraysWithXorK(nums, k);
console.log(result); // Output: 4
// Explanation: The subarrays with XOR equal to 6 are [4, 2], [2, 2, 6], [2, 6, 4], and [6, 4].

