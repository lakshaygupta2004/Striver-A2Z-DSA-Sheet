class Solution {
    sortZeroOneTwo(nums) {
        nums.sort((a, b) => a - b);
       }
}

const sol = new Solution();
console.log(sol.sortZeroOneTwo([2, 0, 2, 1, 1, 0])); // [0, 0, 1, 1, 2, 2]
console.log(sol.sortZeroOneTwo([2, 0, 1])); // [0, 1, 2]
console.log(sol.sortZeroOneTwo([0, 1, 2])); // [0, 1, 2]
console.log(sol.sortZeroOneTwo([1, 0, 2])); // [0, 1, 2]
console.log(sol.sortZeroOneTwo([0, 0, 0])); // [0, 0, 0]