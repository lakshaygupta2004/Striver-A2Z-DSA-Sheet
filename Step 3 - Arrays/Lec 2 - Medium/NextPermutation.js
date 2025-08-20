var nextPermutation = function(nums) {
    let i = nums.length - 2;  
 
     // Step 1: Find the largest index i such that nums[i] < nums[i + 1]  
     while (i >= 0 && nums[i] >= nums[i + 1]) {  
         i--;  
     }  
 
     // Step 2: If such an index is found  
     if (i >= 0) {  
         let j = nums.length - 1;  
         
         // Step 3: Find the largest index j greater than i such that nums[j] > nums[i]  
         while (nums[j] <= nums[i]) {  
             j--;  
         }  
 
         // Step 4: Swap the elements at indices i and j  
         [nums[i], nums[j]] = [nums[j], nums[i]];  
     }  
 
     // Step 5: Reverse the sequence from i + 1 to the end  
     let left = i + 1;  
     let right = nums.length - 1;  
     
     while (left < right) {  
         [nums[left], nums[right]] = [nums[right], nums[left]];  
         left++;  
         right--;  
     }  
 };


// Example usage:
const nums1 = [1, 2, 3];
nextPermutation(nums1);
console.log(nums1); // Output: [1, 3, 2]


const nums2 = [3, 2, 1];
nextPermutation(nums2);
console.log(nums2); // Output: [1, 2, 3]