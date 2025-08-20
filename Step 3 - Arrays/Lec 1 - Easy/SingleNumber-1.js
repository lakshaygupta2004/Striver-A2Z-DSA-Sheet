class Solution {
    singleNumber(nums) {
        //your code goes here
        let xor = 0;

        for(let i = 0; i <= nums.length; i++){
            xor = xor ^ nums[i];
        }
        return xor;
    }
}

const sol = new Solution();
console.log(sol.singleNumber([2, 2, 1])); // 1
console.log(sol.singleNumber([4, 1, 2, 1, 2])); // 4
console.log(sol.singleNumber([1])); // 1
console.log(sol.singleNumber([1, 2, 3, 4, 5, 6, 7, 8, 9])); // 1    