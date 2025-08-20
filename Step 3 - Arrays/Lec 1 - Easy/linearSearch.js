class Solution {
    linearSearch(nums, target) {
        // Your code goes here
        const n = nums.length;

        for(let i = 0; i < n; i++){
            if(nums[i] == target){
                return i;
            }
        }
        return -1;
    }
}

const sol = new Solution();
console.log(sol.linearSearch([1, 2, 3, 4, 5], 3)); // 2
console.log(sol.linearSearch([1, 2, 3, 4, 5], 6)); // -1
console.log(sol.linearSearch([1, 2, 3, 4, 5], 1)); // 0