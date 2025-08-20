class Solution {  
    quickSort(nums) {  
        if (nums.length <= 1) {  
            return nums; // Base case: an array of zero or one element is sorted  
        }  

        const pivot = nums[nums.length - 1]; // Choosing the last element as the pivot  
        const left = [];   // Elements less than the pivot  
        const right = [];  // Elements greater than or equal to the pivot  

        // Partitioning the array into left and right  
        for (let i = 0; i < nums.length - 1; i++) {  
            if (nums[i] < pivot) {  
                left.push(nums[i]);  
            } else {  
                right.push(nums[i]);  
            }  
        }  

        // Recursively applying quickSort on left and right partitions  
        return [...this.quickSort(left), pivot, ...this.quickSort(right)];  
    }  
}  

// Example usage  
const solution = new Solution();  
const nums = [7, 4, 1, 5, 3];  
const sortedArray = solution.quickSort(nums);  
console.log(sortedArray); // Output: [1, 3, 4, 5, 7]  