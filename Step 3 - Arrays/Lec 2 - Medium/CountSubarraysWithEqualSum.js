var subarraySum = function (nums, k) {
    let count = 0;
    const n = nums.length;

    // Iterate through all possible starting points for the subarrays  
    for (let start = 0; start < n; start++) {
        let sum = 0; // Reset sum for each starting point  

        // Iterate through all possible ending points for the subarrays  
        for (let end = start; end < n; end++) {
            sum += nums[end]; // Update the current sum  

            // Check if the current sum equals k  
            if (sum === k) {
                count++; // Increment the count if the sum is k  
            }
        }
    }

    return count;
};

// Example usage:
const nums = [1, 1, 1];
const k = 2;
console.log(subarraySum(nums, k)); // Output: 2 (The subarrays are [1, 1] and [1, 1])
// The output is the number of subarrays that sum to k.





