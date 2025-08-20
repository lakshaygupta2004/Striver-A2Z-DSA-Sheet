class Solution {
    unionArray(nums1, nums2) {
         // Create a Set to store unique values  
    const unionSet = new Set([...nums1, ...nums2]);  
    
    // Convert Set back to an array and sort it  
    return Array.from(unionSet).sort((a, b) => a - b); 
    }
}


const sol = new Solution();
console.log(sol.unionArray([1, 2, 3], [2, 3, 4])); // [1, 2, 3, 4]
console.log(sol.unionArray([1, 2, 3], [4, 5, 6])); // [1, 2, 3, 4, 5, 6]
console.log(sol.unionArray([1, 2, 3], [1, 2, 3])); // [1, 2, 3]
console.log(sol.unionArray([1, 2, 3], [])); // [1, 2, 3]
