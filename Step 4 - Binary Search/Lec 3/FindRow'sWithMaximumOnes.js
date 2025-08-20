class Solution {
    lowerBound(arr, n, x) {
      let low = 0,
        high = n - 1;
      let ans = n;
  
      while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        // maybe an answer
        if (arr[mid] >= x) {
          ans = mid;
          // look for smaller index on the left
          high = mid - 1;
        } else {
          low = mid + 1; // look on the right
        }
      }
      return ans;
    }
    rowWithMax1s(mat) {
      const n = mat.length;
      const m = mat[0].length;
      let cnt_max = 0;
      let index = -1;
  
      // traverse the rows:
      for (let i = 0; i < n; i++) {
        // get the number of 1's:
        let cnt_ones = m - this.lowerBound(mat[i], m, 1);
        if (cnt_ones > cnt_max) {
          cnt_max = cnt_ones;
          index = i;
        }
      }
      return index;
    }
  }

  
// Example usage:
const mat = [
  [0, 0, 1, 1],
  [0, 1, 1, 1],
  [0, 0, 0, 0],
  [1, 1, 1, 1],
]; // binary matrix
const solution = new Solution();
const result = solution.rowWithMax1s(mat);
console.log(result); // Output: 3 (the index of the row with the maximum number of 1's)
// Note: The output is 0-based index, so row 3 corresponds to the 4th row in the matrix.
// The row with the maximum number of 1's is the last row [1, 1, 1, 1] in this case.
// The function returns the index of that row, which is 3.
// The function uses binary search to find the first occurrence of 1 in each row and counts the number of 1's in that row. It keeps track of the maximum count and the corresponding row index.
// The time complexity of this solution is O(n log m), where n is the number of rows and m is the number of columns in the matrix.
// The space complexity is O(1) since we are using a constant amount of extra space.