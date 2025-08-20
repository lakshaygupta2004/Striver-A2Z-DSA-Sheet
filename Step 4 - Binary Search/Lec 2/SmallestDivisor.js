class Solution {
    sumByD(arr, div) {
    let n = arr.length; // size of array
    let sum = 0;
    for (let i = 0; i < n; i++) {
        sum += Math.ceil(arr[i] / div);
    }
    return sum;
}
  smallestDivisor(nums, limit) {
    let n = nums.length;
    if (n > limit) return -1;
    let low = 1;
    let high = Math.max(...nums);

    while (low <= high) {
      let mid = Math.floor((low + high) / 2);
      if (this.sumByD(nums, mid) <= limit) {
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    }
    return low;
  }
}



const sol = new Solution();
console.log(sol.smallestDivisor([1, 2, 5, 9], 6)); // Output: 5
console.log(sol.smallestDivisor([2, 3, 5, 7, 11], 11)); // Output: 3
console.log(sol.smallestDivisor([19], 5)); // Output: 4
console.log(sol.smallestDivisor([1, 2, 3, 4, 5], 15)); // Output: 1