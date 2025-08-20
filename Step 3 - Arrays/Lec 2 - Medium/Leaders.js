class Solution {
    leaders(nums) {
    const leaders = [];  
    let maxFromRight = Number.NEGATIVE_INFINITY;  

    // Traverse the array from the right to the left  
    for (let i = nums.length - 1; i >= 0; i--) {  
        if (nums[i] > maxFromRight) {  
            leaders.push(nums[i]); // Add leader to the result  
            maxFromRight = nums[i]; // Update the maximum from the right  
        }  
    }  

    // Reverse the leaders array to maintain original order  
    return leaders.reverse();  
    }
}

const sol = new Solution();
console.log(sol.leaders([16, 17, 4, 3, 5, 2])); // [17, 5, 2]
console.log(sol.leaders([1, 2, 3, 4])); // [4]
console.log(sol.leaders([7, 5, 6, 3, 4])); // [7, 6, 4]
console.log(sol.leaders([-3,-4,5,1,-4,-5])); // [40]