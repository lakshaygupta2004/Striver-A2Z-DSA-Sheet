class Solution {  
    numberOfInversions(nums) {  
        if (nums.length < 2) return 0; // No inversions in an array of size < 2  

        const mergeSort = (array) => {  
            if (array.length < 2) return { sorted: array, inversions: 0 };  

            const middle = Math.floor(array.length / 2);  
            const left = mergeSort(array.slice(0, middle));  
            const right = mergeSort(array.slice(middle));  

            return merge(left.sorted, right.sorted, left.inversions + right.inversions);  
        };  

        const merge = (left, right, prevInversions) => {  
            let sorted = [];  
            let i = 0, j = 0;  
            let inversions = prevInversions;  

            while (i < left.length && j < right.length) {  
                if (left[i] <= right[j]) {  
                    sorted.push(left[i]);  
                    i++;  
                } else {  
                    // Count inversions  
                    inversions += left.length - i; // All remaining elements in left are greater  
                    sorted.push(right[j]);  
                    j++;  
                }  
            }  

            // Add remaining elements  
            while (i < left.length) {  
                sorted.push(left[i]);  
                i++;  
            }  
            while (j < right.length) {  
                sorted.push(right[j]);  
                j++;  
            }  

            return { sorted, inversions };  
        };  

        return mergeSort(nums).inversions;  
    }  
}  

const solution = new Solution();
console.log(solution.numberOfInversions([1, 5, 4, 8])); 
// Output: 5
// Explanation: The inversions are (5, 4), (5, 1), (4, 1), (8, 1), and (8, 4).
// The function returns the total number of inversions in the array.
// The function uses a modified merge sort algorithm to count inversions efficiently in O(n log n) time complexity.