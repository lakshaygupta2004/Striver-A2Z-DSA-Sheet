class Solution {
    getFloorAndCeil(nums, x) {
      let floor = -1; // Initialize floor
      let ceil = -1; // Initialize ceil
  
      for (let num of nums) {
        if (num <= x) {
          floor = num; // Update floor
        }
        if (num >= x && ceil === -1) {
          ceil = num; // Update ceil (only the first occurrence)
        }
      }
  

      return `${floor} ${ceil}`; // Return floor and ceil as a string
    }
  }

  const solution = new Solution();
    const nums = [1, 2, 8, 10, 10, 12, 19];
    const x = 5;
    const result = solution.getFloorAndCeil(nums, x);
    console.log(result); // Output: "2, 8"
    // Explanation: The floor of 5 is 2 and the ceil of 5 is 8.


