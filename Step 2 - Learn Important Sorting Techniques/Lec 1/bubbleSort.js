class Solution {
    bubbleSort(nums) {
        const n = nums.length;  

    // Outer loop for each element in the array  
    for (let i = 0; i < n - 1; i++) {  
        // Inner loop for comparing adjacent elements  
        for (let j = 0; j < n - 1 - i; j++) {  
            // If the current element is greater than the next element, swap them  
            if (nums[j] > nums[j + 1]) {  
                const temp = nums[j];  
                nums[j] = nums[j + 1];  
                nums[j + 1] = temp;  
            }  
        }  
    }  
    return nums;  
    }
}

// Example usage:
const solution = new Solution();
const nums = [7, 4, 1, 5, 3];
const sortedArray = solution.bubbleSort(nums);
console.log(sortedArray); // Output: [1, 3, 4, 5, 7]