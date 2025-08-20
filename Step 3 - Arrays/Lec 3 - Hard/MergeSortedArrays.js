var merge = function(nums1, m, nums2, n) {
    // Start from the end of both arrays  
    let i = m - 1; // Pointer for nums1  
    let j = n - 1; // Pointer for nums2  
    let k = m + n - 1; // Pointer for the merged array  

    // Merge the arrays from the back  
    while (i >= 0 && j >= 0) {  
        if (nums1[i] > nums2[j]) {  
            nums1[k] = nums1[i];  
            i--;  
        } else {  
            nums1[k] = nums2[j];  
            j--;  
        }  
        k--;  
    }  

    // If there are still elements in nums2, add them  
    while (j >= 0) {  
        nums1[k] = nums2[j];  
        j--;  
        k--;  
    }  

    // No need to copy the remaining elements of nums1, they are already in place
};

// Example usage:
const nums1 = [1, 2, 3, 0, 0, 0]; // nums1 has extra space for nums2
const m = 3; // Number of elements in nums1
const nums2 = [2, 5, 6]; // nums2 is the second sorted array
const n = 3; // Number of elements in nums2
merge(nums1, m, nums2, n);
console.log(nums1); // Output: [1, 2, 2, 3, 5, 6]

// Explanation: The merged array is [1, 2, 2, 3, 5, 6], which is sorted.
// The function modifies nums1 in place to contain the merged sorted array. 
// The time complexity is O(m + n), where m and n are the lengths of nums1 and nums2 respectively.
// The space complexity is O(1) since we are merging in place without using extra space for the merged array.