class Solution {
    upperBound(arr, x, n) {
      let low = 0,
        high = n - 1;
      let ans = n;
  
      while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        // maybe an answer
        if (arr[mid] > x) {
          ans = mid;
          // look for a smaller index on the left
          high = mid - 1;
        } else {
          low = mid + 1; // look on the right
        }
      }
      return ans;
    }
    countSmallEqual(matrix, m, n, x) {
      let cnt = 0;
      for (let i = 0; i < m; i++) {
        cnt += this.upperBound(matrix[i], x, n);
      }
      return cnt;
    }
    findMedian(matrix) {
      const m = matrix.length;
      const n = matrix[0].length;
      let low = Number.MAX_SAFE_INTEGER,
        high = Number.MIN_SAFE_INTEGER;
  
      // point low and high to the right elements:
      for (let i = 0; i < m; i++) {
        low = Math.min(low, matrix[i][0]);
        high = Math.max(high, matrix[i][n - 1]);
      }
  
      let req = Math.floor((n * m) / 2);
      while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        let smallEqual = this.countSmallEqual(matrix, m, n, mid);
        if (smallEqual <= req) low = mid + 1;
        else high = mid - 1;
      }
      return low;
    }
  }

  
// Example usage:
const matrix = [
  [1, 3, 5],
  [2, 6, 9],
  [3, 7, 10],
]; // binary matrix
const solution = new Solution();
const result = solution.findMedian(matrix);
console.log(result); // Output: 5 (the median of the matrix)
// Note: The output is the median of the matrix, which is 5 in this case.
// The function uses binary search to find the median by counting the number of elements less than or equal to a mid value. It keeps adjusting the low and high bounds until it finds the median.
// The time complexity of this solution is O(m log n), where m is the number of rows and n is the number of columns in the matrix.
// The space complexity is O(1) since we are using a constant amount of extra space.
// The function returns the median of the matrix, which is the middle value when the matrix is flattened and sorted.