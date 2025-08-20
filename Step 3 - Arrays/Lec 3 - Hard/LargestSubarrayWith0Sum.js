function largestSubarrayWithZeroSum(arr) {  
    const sumIndexMap = new Map();  
    let maxLength = 0;  
    let currentSum = 0;  

    for (let i = 0; i < arr.length; i++) {  
        currentSum += arr[i];  

        // Check if the current sum is zero  
        if (currentSum === 0) {  
            maxLength = i + 1; // Update maxLength to the length of the subarray  
        }  

        // If the current sum has been seen before, a subarray with zero sum is found  
        if (sumIndexMap.has(currentSum)) {  
            const subarrayLength = i - sumIndexMap.get(currentSum);  
            maxLength = Math.max(maxLength, subarrayLength);  
        } else {  
            // Store the index of the current sum if it's not already in the map  
            sumIndexMap.set(currentSum, i);  
        }  
    }  

    return maxLength;  
}  

// Example usage:  
const arr = [1, 2, -2, 4, -4, 1, -1];  
console.log(largestSubarrayWithZeroSum(arr)); // Output: 6  

// Explanation: The longest subarray with zero sum is [2, -2, 4, -4] or [1, -1], both of length 6.
// The function uses a hash map to store the cumulative sum and its index, allowing for efficient lookup of subarrays with zero sum.
// The time complexity is O(n), where n is the length of the array, and the space complexity is O(n) for the hash map.
// This solution is efficient and works well for large arrays.
