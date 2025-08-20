class Solution {
    findMaxConsecutiveOnes(nums) {
        let maxi = 0;
        let count = 0;

        for(let i = 0; i < nums.length; i++){
            if(nums[i] == 1){
                count++;
                maxi = Math.max(maxi, count);
            }
            else{
                count = 0;
            }
        }
        return maxi;
    }
}

const sol = new Solution();
console.log(sol.findMaxConsecutiveOnes([1, 1, 0, 1, 1, 1])); // 3
console.log(sol.findMaxConsecutiveOnes([1, 0, 1, 1, 0, 1])); // 2
console.log(sol.findMaxConsecutiveOnes([0, 0, 0])); // 0
console.log(sol.findMaxConsecutiveOnes([1, 1, 1])); // 3