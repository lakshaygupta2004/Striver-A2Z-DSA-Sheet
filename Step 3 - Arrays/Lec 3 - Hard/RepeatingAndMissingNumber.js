class Solution {
    findMissingRepeatingNumbers(nums) {
    const n = nums.length;  
    let repeating = -1;  

    // Place each number at its correct index  
    for (let i = 0; i < n; i++) {  
        const index = Math.abs(nums[i]) - 1;  // Get the index from the number  
        if (nums[index] < 0) {  
            repeating = index + 1;  // Mark repeating number  
        } else {  
            nums[index] = -nums[index];  // Negate the value at the index  
        }  
    }  

    // Identify the missing number  
    let missing = -1;  
    for (let i = 0; i < n; i++) {  
        if (nums[i] > 0) {  
            missing = i + 1;  // The index + 1 is the missing number  
            break;  
        }  
    }  

    return [repeating, missing];  
    }
}

const solution = new Solution();
const nums = [3, 1, 3]; // Example input
const result = solution.findMissingRepeatingNumbers(nums);
console.log(result); // Output: [3, 2]
// Explanation: The repeating number is 3 and the missing number is 2.
// The function modifies the input array in place to find the repeating and missing numbers.
// It uses the properties of negative numbers to mark visited indices and identify the missing number.
// The time complexity is O(n) and the space complexity is O(1) since we are using constant extra space.
// This solution is efficient and works well for large arrays.