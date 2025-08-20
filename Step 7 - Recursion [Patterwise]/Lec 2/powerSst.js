var subsets = function (nums) {
    const result = [];
    nums.sort(); // Optional, for handling duplicates systematically

    const backtrack = (start, path) => {
        result.push([...path]);
        for (let i = start; i < nums.length; i++) {
            // To avoid duplicates: skip duplicates
            if (i > start && nums[i] === nums[i - 1]) continue;
            path.push(nums[i]);
            backtrack(i + 1, path);
            path.pop();
        }
    };

    backtrack(0, []);
    return result;
};


// Example usage
const nums = [1, 2, 2];
const output = subsets(nums);
console.log(output); // Output: [ [], [1], [1, 2], [1, 2, 2], [2], [2, 2] ]
// Explanation: The function generates all possible subsets of a given array of numbers, including duplicates.
// Note: The function uses backtracking to explore all combinations of elements.
// Note: The result includes the empty subset and all unique subsets.
// Note: The function sorts the input array to handle duplicates systematically.
// Note: The function uses a path array to keep track of the current subset being built.
// Note: The function avoids adding duplicate subsets by checking if the current element is the same as the previous one when iterating.
// Note: The function returns an array containing all unique subsets of the input array.