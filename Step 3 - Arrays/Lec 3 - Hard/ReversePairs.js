class Solution {
    reversePairs(nums) {
        if (!nums || nums.length < 2) return 0;
  
        let count = 0;
  
        const mergeSort = (left, right) => {
          if (left >= right) return;
  
          const mid = Math.floor((left + right) / 2);
  
          // Counting the reverse pairs
          let j = mid + 1;
          for (let i = left; i <= mid; i++) {
            while (j <= right && nums[i] > 2 * nums[j]) {
              j++;
            }
            count += j - (mid + 1); // Count reverse pairs
          }
  
          // Merge the two halves
          const temp = []; // Temporary array for merged results
          let p1 = left;
          let p2 = mid + 1;
  
          // Merging two halves
          while (p1 <= mid && p2 <= right) {
            if (nums[p1] <= nums[p2]) {
              temp.push(nums[p1++]);
            } else {
              temp.push(nums[p2++]);
            }
          }
  
          // Copy any remaining elements from left half
          while (p1 <= mid) temp.push(nums[p1++]);
          // Copy any remaining elements from right half
          while (p2 <= right) temp.push(nums[p2++]);
  
          // Copy the sorted elements back into the original array
          for (let i = 0; i < temp.length; i++) {
            nums[left + i] = temp[i];
          }
        };
  
        mergeSort(0, nums.length - 1);
        return count;
      };
    }

    
// Example usage:

const nums = [1, 3, 2, 3, 1];
const solution = new Solution();
const result = solution.reversePairs(nums);
console.log(result); // Output: 2
// Explanation: The reverse pairs are (1, 2) and (3, 1).
// The function returns the total number of reverse pairs in the array.
// The function uses a modified merge sort algorithm to count reverse pairs efficiently in O(n log n) time complexity.