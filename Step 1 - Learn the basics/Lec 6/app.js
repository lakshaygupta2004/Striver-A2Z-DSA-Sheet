class Solution {
    mostFrequentElement(nums) {
        const frequencyMap = {};  

    // Count the frequency of each element  
    nums.forEach(num => {  
        frequencyMap[num] = (frequencyMap[num] || 0) + 1;  
    });  

    let maxCount = 0;  
    let result = Infinity;  

    // Determine the highest occurring element  
    for (const num in frequencyMap) {  
        const count = frequencyMap[num];  
        if (count > maxCount || (count === maxCount && num < result)) {  
            maxCount = count;  
            result = Number(num);  
        }  
    }  

    return result;  
    }
}

const solution = new Solution();
console.log(solution.mostFrequentElement([1, 2, 3, 1, 2, 1])); // Output: 1
console.log(solution.mostFrequentElement([1, 2, 3, 4, 5])); // Output: 1
console.log(solution.mostFrequentElement([1, 2, 2, 3, 3])); // Output: 2