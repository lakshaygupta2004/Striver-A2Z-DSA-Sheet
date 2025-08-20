class Solution {
    maxSubArray(nums) {
        const n = nums.length;
        let sum = 0;
        let maxi = nums[0];

        for(let i = 0; i < n; i++){
            sum += nums[i];

            if(sum > maxi){
                maxi = sum;
            }

            if(sum < 0){
                sum = 0;
            }
        }
        return maxi;
    }
}

const sol = new Solution();
console.log(sol.maxSubArray([-2,1,-3,4,-1,2,1,-5,4])); // 6
console.log(sol.maxSubArray([1])); // 1
console.log(sol.maxSubArray([5,4,-1,7,8])); // 23
console.log(sol.maxSubArray([-1,-2,-3,-4])); // -1