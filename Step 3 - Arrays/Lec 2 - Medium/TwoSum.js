class Solution {
    twoSum(nums, target) {

        const numMap = new Map();  
    
    for (let i = 0; i < nums.length; i++) {  
        const complement = target - nums[i];  
        
        if (numMap.has(complement)) {  
            return [numMap.get(complement), i];  
        }  
        
        numMap.set(nums[i], i);  
    }  
    
    throw new Error("No two sum solution");
    }
}


const sol = new Solution();
console.log(sol.twoSum([2, 7, 11, 15], 9)); // [0, 1]
console.log(sol.twoSum([3, 2, 4], 6)); // [1, 2]
console.log(sol.twoSum([3, 3], 6)); // [0, 1]
console.log(sol.twoSum([1, 2, 3, 4, 5], 8)); // [2, 4]