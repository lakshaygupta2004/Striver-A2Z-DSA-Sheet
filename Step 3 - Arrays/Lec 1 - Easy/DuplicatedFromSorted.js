class Solution {
    removeDuplicates(nums) {
        let i = 0;
        for(let j = 1; j < nums.length; j++){
            if(nums[i] != nums[j]){
                nums[i + 1] = nums[j];
                i++;
            }
        }
        return i + 1;
    }
}

const sol = new Solution();
console.log(sol.removeDuplicates([1, 1, 2])); // 2
console.log(sol.removeDuplicates([0, 0, 1, 1, 2, 2, 3, 4])); // 5