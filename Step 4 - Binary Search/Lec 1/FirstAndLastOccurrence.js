class Solution {
    searchRange(nums, target) {
        const binarySearch = (left) => {  
        let low = 0, high = nums.length - 1;  
        while (low <= high) {  
            const mid = Math.floor((low + high) / 2);  
            if (nums[mid] < target) {  
                low = mid + 1;  
            } else if (nums[mid] > target) {  
                high = mid - 1;  
            } else {  
                // Found target. Return index depending on left flag  
                return left ? findLeft(mid) : findRight(mid);  
            }  
        }  
        return -1;  
    };  

    const findLeft = (index) => {  
        while (index > 0 && nums[index - 1] === target) {  
            index--;  
        }  
        return index;  
    };  

    const findRight = (index) => {  
        while (index < nums.length - 1 && nums[index + 1] === target) {  
            index++;  
        }  
        return index;  
    };  

    const leftIndex = binarySearch(true);  
    if (leftIndex === -1) return [-1, -1]; // Target not found  

    const rightIndex = binarySearch(false);  
    return [leftIndex, rightIndex];  
    }
}


// Example usage:
const nums = [5, 7, 7, 8, 8, 10];
const target = 8;
const solution = new Solution();
const result = solution.searchRange(nums, target);
console.log(result); // Output: [3, 4]
// Explanation: The target 8 is found at indices 3 and 4 in the array nums.
// The function returns the starting and ending indices of the target in the sorted array nums.
// If the target is not found, it returns [-1, -1].
// The time complexity of this binary search algorithm is O(log n), where n is the size of the array nums.
// The function uses binary search to find the starting and ending indices of the target in the sorted array nums.