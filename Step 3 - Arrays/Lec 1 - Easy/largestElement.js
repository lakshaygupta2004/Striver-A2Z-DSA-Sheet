class Solution {
    largestElement(nums) {
        let largest = nums[0];
        for(let i = 0; i <= nums.length - 1; i++){
            if(largest < nums[i]){
                largest = nums[i];
            }
        }
        return largest;
    }
}

const sol = new Solution();
console.log(sol.largestElement([1, 2, 3, 4, 5])); // 5
