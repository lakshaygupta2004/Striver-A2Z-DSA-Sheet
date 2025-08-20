class Solution {
    missingNumber(nums) {
        const n = nums.length;
        let s2 = 0;
        let sum = n*(n+1)/2

        for(let i = 0; i <= n-1; i++){
            s2 += nums[i];
        }
        return (sum - s2);
    }
}

const sol = new Solution();
console.log(sol.missingNumber([3, 0, 1])); // 2
console.log(sol.missingNumber([0, 1])); // 2