class Solution {
    moveZeroes(nums) {
      const n = nums.length;
      let j = -1;
      let temp = 0;
  
      for (let i = 0; i < n; i++) {
        if (nums[i] == 0) {
          j = i;
          break;
        }
      }
  
      if (j == -1) return nums;
  
      for (let i = j + 1; i < n; i++) {
        if (nums[i] != 0) {
          temp = nums[i];
          nums[i] = nums[j];
          nums[j] = temp;
          j++;
        }
      }
      return nums;
    }
  }

  
const sol = new Solution();
console.log(sol.moveZeroes([0, 1, 0, 3, 12])); // [1, 3, 12, 0, 0]
console.log(sol.moveZeroes([0, 0, 1])); // [1, 0, 0]