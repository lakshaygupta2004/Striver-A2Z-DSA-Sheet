var search = function (nums, target) {
    let n = nums.length; // size of the array.
    let low = 0, high = n - 1;
    while (low <= high) {
        let mid = Math.floor((low + high) / 2);

        //if mid points the target
        if (nums[mid] === target) return true;

        //Edge case:
        if (nums[low] === nums[mid] && nums[mid] === nums[high]) {
            low = low + 1;
            high = high - 1;
            continue;
        }

        //if left part is sorted:
        if (nums[low] <= nums[mid]) {
            if (nums[low] <= target && target <= nums[mid]) {
                //element exists:
                high = mid - 1;
            }
            else {
                //element does not exist:
                low = mid + 1;
            }
        }
        else { //if right part is sorted:
            if (nums[mid] <= target && target <= nums[high]) {
                //element exists:
                low = mid + 1;
            }
            else {
                //element does not exist:
                high = mid - 1;
            }
        }
    }
    return false;
};

// Example usage:
const nums = [2, 5, 6, 0, 0, 1, 2];
const target = 0;
const result = search(nums, target);
console.log(`The target ${target} is ${result ? 'found' : 'not found'} in the array.`); // Output: The target 0 is found in the array.
// Explanation: The function uses binary search to find the target in the rotated sorted array nums.
// It checks if the left or right side of the array is sorted and narrows down the search space accordingly.
// If the target is found, it returns true; otherwise, it returns false.
// The time complexity is O(log n) in the average case, and O(n) in the worst case (if the array is not rotated).
// The space complexity is O(1) since we are using a constant amount of extra space.