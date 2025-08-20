var longestConsecutive = function(nums) {
    const numSet = new Set(nums);  
    let longestStreak = 0;  

    for (const num of numSet) {  
        // Check if it's the start of a sequence  
        if (!numSet.has(num - 1)) {  
            let currentNum = num;  
            let currentStreak = 1;  

            // Count the length of the sequence  
            while (numSet.has(currentNum + 1)) {  
                currentNum++;  
                currentStreak++;  
            }  

            longestStreak = Math.max(longestStreak, currentStreak);  
        }  
    }  

    return longestStreak;
};


// Example usage:
const nums1 = [100, 4, 200, 1, 3, 2];
console.log(longestConsecutive(nums1)); // Output: 4 (The longest consecutive sequence is [1, 2, 3, 4])



const nums2 = [0, 0, 1, 1, 2, 2, 3, 3, 4];
console.log(longestConsecutive(nums2)); // Output: 5 (The longest consecutive sequence is [0, 1, 2, 3, 4])