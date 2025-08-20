class Solution {
    selectionSort(nums) {
        const n = nums.length;  

    for (let i = 0; i < n - 1; i++) {  
        // Find the minimum element in unsorted array  
        let minIndex = i;  
        for (let j = i + 1; j < n; j++) {  
            if (nums[j] < nums[minIndex]) {  
                minIndex = j;  
            }  
        }  
        // Swap the found minimum element with the first element  
        if (minIndex !== i) {  
            const temp = nums[i];  
            nums[i] = nums[minIndex];  
            nums[minIndex] = temp;  
        }  
    }  

    return nums;
    }
}

// Example usage:
const solution = new Solution();
const nums = [7, 4, 1, 5, 3];
const sortedArray = solution.selectionSort(nums);
console.log(sortedArray); // Output: [1, 3, 4, 5, 7]