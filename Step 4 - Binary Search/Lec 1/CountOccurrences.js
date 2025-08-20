function countOccurrences(arr, target) {  
    // Helper function to find the leftmost index of the target  
    const findLeftIndex = (arr, target) => {  
        let left = 0;  
        let right = arr.length - 1;  
        let leftIndex = -1;  
        
        while (left <= right) {  
            const mid = Math.floor((left + right) / 2);  
            if (arr[mid] === target) {  
                leftIndex = mid; // Record the position  
                right = mid - 1; // Search in the left half  
            } else if (arr[mid] < target) {  
                left = mid + 1; // Move right  
            } else {  
                right = mid - 1; // Move left  
            }  
        }  
        
        return leftIndex;  
    };  

    // Helper function to find the rightmost index of the target  
    const findRightIndex = (arr, target) => {  
        let left = 0;  
        let right = arr.length - 1;  
        let rightIndex = -1;  
        
        while (left <= right) {  
            const mid = Math.floor((left + right) / 2);  
            if (arr[mid] === target) {  
                rightIndex = mid; // Record the position  
                left = mid + 1; // Search in the right half  
            } else if (arr[mid] < target) {  
                left = mid + 1; // Move right  
            } else {  
                right = mid - 1; // Move left  
            }  
        }  
        
        return rightIndex;  
    };  

    const leftIndex = findLeftIndex(arr, target);  
    const rightIndex = findRightIndex(arr, target);  

    // If target is not found, return 0  
    if (leftIndex === -1 || rightIndex === -1) {  
        return 0;  
    }  

    return rightIndex - leftIndex + 1; // Count of occurrences  
}  

// Example usage: 
const arr = [1, 2, 2, 2, 3, 4, 5];
const target = 2;
const count = countOccurrences(arr, target);
console.log(`The target ${target} occurs ${count} times in the array.`); // Output: The target 2 occurs 3 times in the array.
// Explanation: The function uses binary search to find the leftmost and rightmost indices of the target in the sorted array arr.
// The count of occurrences is calculated as the difference between the rightmost and leftmost indices plus one.
// The time complexity of this binary search algorithm is O(log n), where n is the size of the array arr.
// The function returns the count of occurrences of the target in the sorted array arr.