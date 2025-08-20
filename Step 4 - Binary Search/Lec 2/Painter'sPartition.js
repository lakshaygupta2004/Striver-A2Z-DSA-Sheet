class Solution {
    countPartitions(a, maxSum) {
      let n = a.length; // size of array
      let partitions = 1;
      let subarraySum = 0;
      for (let i = 0; i < n; i++) {
        if (subarraySum + a[i] <= maxSum) {
          // insert element to current subarray
          subarraySum += a[i];
        } else {
          // insert element to next subarray
          partitions++;
          subarraySum = a[i];
        }
      }
      return partitions;
    }
  
    largestSubarraySumMinimized(a, k) {
      let low = Math.max(...a);
      let high = a.reduce((acc, curr) => acc + curr, 0);
      // Apply binary search
      while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        let partitions = this.countPartitions(a, mid);
        if (partitions > k) {
          low = mid + 1;
        } else {
          high = mid - 1;
        }
      }
      return low;
    }
  }

  
// Example usage:
const a = [1, 2, 3, 4, 5]; // array of integers
const k = 2; // number of partitions
const solution = new Solution();
const result = solution.largestSubarraySumMinimized(a, k);
console.log(result); // Output: 9 (the minimized largest sum of the subarrays)
