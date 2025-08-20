class Solution {
  rotateArray(nums, k) {
    const n = nums.length;
    // Normalize k to prevent unnecessary rotations
    k = k % n;

    // Reverse the entire array
    reverse(nums, 0, n - 1);
    // Reverse the first k elements
    reverse(nums, 0, k - 1);
    // Reverse the remaining elements
    reverse(nums, k, n - 1);

    return nums;
  }

  reverse(arr, start, end) {
    while (start < end) {
      const temp = arr[start];
      arr[start] = arr[end];
      arr[end] = temp;
      start++;
      end--;
    }
  }
}

const sol = new Solution();
console.log(sol.rotateArray([1, 2, 3, 4, 5], 2)); // [3, 4, 5, 1, 2]
console.log(sol.rotateArray([1, 2, 3, 4, 5], 3)); // [4, 5, 1, 2, 3]
console.log(sol.rotateArray([1, 2, 3, 4, 5], 5)); // [1, 2, 3, 4, 5]
