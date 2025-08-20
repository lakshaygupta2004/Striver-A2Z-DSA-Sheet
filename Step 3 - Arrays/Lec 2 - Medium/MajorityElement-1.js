class Solution {
    majorityElement(nums) {
        const n = nums.length;
        let count = 0;
        let el;

        for(let i = 0; i < n; i++){
            if(count == 0){
                count = 1;
                el = nums[i];
            }
            else if(nums[i] == el){
                count++;
            }
            else count--;
        }

        let count1 = 0;
        for(let i = 0; i < n; i++){
            if(nums[i] == el) count1++;
        }
        if(count1 > n / 2){
            return el;
        }
        return -1;
    }
}


const sol = new Solution();
console.log(sol.majorityElement([3, 2, 3])); // 3
console.log(sol.majorityElement([2, 2, 1, 1, 1, 2, 2])); // 2
console.log(sol.majorityElement([1])); // 1
console.log(sol.majorityElement([1, 2, 3, 4, 5, 6, 7, 8, 9])); // -1
console.log(sol.majorityElement([1, 1, 2, 2, 3, 3, 4, 4])); // -1