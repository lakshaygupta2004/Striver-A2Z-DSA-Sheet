class Solution {
    maxProduct(nums) {
        if (nums.length === 0) return 0;  

    let maxProduct = nums[0];  
    let currentMax = nums[0];  
    let currentMin = nums[0];  

    for (let i = 1; i < nums.length; i++) {  
        let num = nums[i];  
        
        // If the current number is negative, swap the max and min  
        if (num < 0) {  
            [currentMax, currentMin] = [currentMin, currentMax];  
        }  
        
        // Calculate the maximum and minimum products  
        currentMax = Math.max(num, currentMax * num);  
        currentMin = Math.min(num, currentMin * num);  

        // Update the overall maximum product  
        maxProduct = Math.max(maxProduct, currentMax);  
    }  

    return maxProduct;  
    }
}


// Example usage:
const nums = [2, 3, -2, 4]; // Example input
const solution = new Solution();
const result = solution.maxProduct(nums);
console.log(result); // Output: 6
// Explanation: The maximum product subarray is [2, 3], which has a product of 6.
// The function returns the maximum product of a contiguous subarray in the input array.
// The function uses a dynamic programming approach to keep track of the maximum and minimum products at each step, allowing it to handle negative numbers efficiently.
// The time complexity is O(n), where n is the length of the input array, and the space complexity is O(1) since it uses a constant amount of extra space.  