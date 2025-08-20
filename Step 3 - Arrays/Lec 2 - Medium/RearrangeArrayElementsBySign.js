class Solution {
    rearrangeArray(nums) {
        const n = nums.length;
    let ans = [n];
    let posIndex = 0, negIndex = 1;
    for(let i = 0; i < n; i++){
        if(nums[i] < 0){
            ans[negIndex] = nums[i];
            negIndex += 2;
        }
        else {
            ans[posIndex] = nums[i];
            posIndex += 2;
        }
    }
    return ans;
    }
}


const sol = new Solution();
console.log(sol.rearrangeArray([3,1,-2,-5,2,-4])); // [3,-2,1,-5,2,-4]
console.log(sol.rearrangeArray([-1,1,-2,2,-3,3])); // [1,-1,2,-2,3,-3]
console.log(sol.rearrangeArray([-1,-1,1,1])); // [1,-1,1,-1]