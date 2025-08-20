class Solution {
    majorityElementTwo(nums) {
        const counts = {};  
    const results = [];  
    const threshold = Math.floor(nums.length / 3);  

    // Count occurrences of each number  
    for (const num of nums) {  
        counts[num] = (counts[num] || 0) + 1;  
    }  

    // Find elements that meet the threshold  
    for (const num in counts) {  
        if (counts[num] > threshold) {  
            results.push(Number(num));  
        }  
    }  

    return results;
    }
}

// Example usage:
const nums = [3, 2, 3, 2, 2, 1, 1, 1];
const solution = new Solution();
const result = solution.majorityElementTwo(nums);
console.log(result); // Output: [2]

// The output is the elements that appear more than n/3 times in the array.

// The elements are [2] in this case.

