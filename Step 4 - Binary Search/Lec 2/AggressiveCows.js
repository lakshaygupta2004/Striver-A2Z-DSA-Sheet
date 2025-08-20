class Solution {
    canWePlace(stalls, dist, cows) {
    const n = stalls.length; // size of array
    let cntCows = 1; // number of cows placed
    let last = stalls[0]; // position of last placed cow
    for (let i = 1; i < n; i++) {
        if (stalls[i] - last >= dist) {
            cntCows++; // place next cow
            last = stalls[i]; // update the last location
        }
        if (cntCows >= cows) return true;
    }
    return false;
}
    aggressiveCows(nums, k) {
        const n = nums.length; // size of array
    nums.sort((a, b) => a - b); // sort the stalls array

    let low = 1, high = nums[n - 1] - nums[0];
    // apply binary search
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (this.canWePlace(nums, mid, k)) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return high;
    }
}



// Example usage:
const nums = [1, 2, 4, 8, 9]; // positions of stalls
const k = 3; // number of cows
const solution = new Solution();
const result = solution.aggressiveCows(nums, k);
console.log(result); // Output: 3 (the maximum minimum distance between cows)
// Example usage with different stalls and cows values:
const nums2 = [1, 3, 6, 7, 9]; // positions of stalls
const k2 = 4; // number of cows
const result2 = solution.aggressiveCows(nums2, k2);

console.log(result2); // Output: 2 (the maximum minimum distance between cows)
