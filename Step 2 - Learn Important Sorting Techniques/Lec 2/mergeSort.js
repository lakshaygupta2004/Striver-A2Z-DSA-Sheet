class Solution {  
    mergeSort(nums) {  
        if (nums.length <= 1) {  
            return nums;  
        }  

        const mid = Math.floor(nums.length / 2);  
        const left = this.mergeSort(nums.slice(0, mid));  
        const right = this.mergeSort(nums.slice(mid));  

        return this.merge(left, right);  
    }  

    merge(left, right) {  
        const sortedArray = [];  
        let leftIndex = 0;  
        let rightIndex = 0;  

        while (leftIndex < left.length && rightIndex < right.length) {  
            if (left[leftIndex] <= right[rightIndex]) {  
                sortedArray.push(left[leftIndex]);  
                leftIndex++;  
            } else {  
                sortedArray.push(right[rightIndex]);  
                rightIndex++;  
            }  
        }  

        // Concatenate any remaining elements  
        return sortedArray.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));  
    }  

    sortArray(nums) {  
        return this.mergeSort(nums);  
    }  
}  

// Example usage:  
const solution = new Solution();  
const nums = [7, 4, 1, 5, 3];  
const sortedArray = solution.sortArray(nums);  
console.log(sortedArray); // Output: [1, 3, 4, 5, 7]  