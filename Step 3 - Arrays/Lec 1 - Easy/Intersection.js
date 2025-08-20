class Solution {
    intersection(nums1, nums2) {
        let set = new Set();
        let result = [];
        
        for(let i = 0; i < nums1.length; i++){
            set.add(nums1[i]);
        }
        
        for(let j = 0; j < nums2.length; j++){
            if(set.has(nums2[j])){
                result.push(nums2[j]);
                set.delete(nums2[j]); // To avoid duplicates in the result
            }
        }
        
        return result;
    }
}

const sol = new Solution();
console.log(sol.intersection([1, 2, 2, 1], [2, 2])); // [2]
console.log(sol.intersection([4, 9, 5], [9, 4, 9, 8, 4])); // [9, 4]
console.log(sol.intersection([1, 2, 3], [4, 5, 6])); // []
console.log(sol.intersection([1, 2, 3], [1, 2, 3])); // [1, 2, 3]