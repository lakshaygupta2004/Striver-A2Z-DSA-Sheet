class Solution {
    fourSum(nums, target) {
        const result = [];
    const seen = new Set();

    nums.sort((a, b) => a - b); // Sort the array  

    const n = nums.length;

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            let left = j + 1;
            let right = n - 1;

            while (left < right) {
                const sum = nums[i] + nums[j] + nums[left] + nums[right];

                if (sum === target) {
                    const quad = [nums[i], nums[j], nums[left], nums[right]];
                    const quadStr = quad.join(',');

                    if (!seen.has(quadStr)) {
                        result.push(quad);
                        seen.add(quadStr);
                    }

                    left++;
                    right--;
                } else if (sum < target) {
                    left++;
                } else {
                    right--;
                }
            }
        }
    }

    return result;
    }
}


// Example usage:
const nums = [1, 0, -1, 0, -2, 2];
const target = 0;
const solution = new Solution();
const result = solution.fourSum(nums, target);
console.log(result); // Output: [[-2, -1, 0, 1], [-2, 0, 0, 2], [-1, 0, 0, 1]]