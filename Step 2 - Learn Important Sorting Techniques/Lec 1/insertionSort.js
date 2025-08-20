class Solution {
    insertionSort(nums) {
        const n = nums.length;  

    // Traverse through 1 to n  
    for (let i = 1; i < n; i++) {  
        const key = nums[i];  
        let j = i - 1;  

        // Move elements of arr[0..i-1] that are greater than key  
        // to one position ahead of their current position  
        while (j >= 0 && nums[j] > key) {  
            nums[j + 1] = nums[j];  
            j--;  
        }  
        // Place key at the correct position  
        nums[j + 1] = key;  
    }  
    return nums;
    }
}


// Example usage:
const solution = new Solution();
const nums = [7, 4, 1, 5, 3];
const sortedArray = solution.insertionSort(nums);
console.log(sortedArray); // Output: [1, 3, 4, 5, 7]