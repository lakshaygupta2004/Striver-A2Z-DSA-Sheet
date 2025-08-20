class Solution {
    searchMatrix(mat, target) {
      let n = mat.length;
      let m = mat[0].length;
  
      // apply binary search:
      let low = 0,
        high = n * m - 1;
      while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        let row = Math.floor(mid / m);
        let col = mid % m;
  
        if (mat[row][col] === target) return true;
        else if (mat[row][col] < target) low = mid + 1;
        else high = mid - 1;
      }
      return false;
    }
  }

  const sol = new Solution();
console.log(sol.searchMatrix([[1, 3]], 3));
console.log(sol.searchMatrix([[1, 3]], 2));
console.log(sol.searchMatrix([[1, 3]], 1));
console.log(sol.searchMatrix([[1, 3]], 4));
