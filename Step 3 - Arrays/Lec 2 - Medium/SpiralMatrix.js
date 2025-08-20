class Solution {
    spiralOrder(matrix) {
         let n = matrix.length;
    let m = matrix[0].length;
    let top = 0, bottom = n - 1;
    let left = 0, right = m - 1;
    let ans = [];

    while (top <= bottom && left <= right) {

        for (let i = left; i <= right; i++) {
            ans.push(matrix[top][i]);
        }
        top++;


        for (let i = top; i <= bottom; i++) {
            ans.push(matrix[i][right]);
        }
        right--;

        if (top <= bottom) {
            for (let i = right; i >= left; i--) {
                ans.push(matrix[bottom][i]);
            }
            bottom--;
        }

        if (left <= right) {
            for (let i = bottom; i >= top; i--) {
                ans.push(matrix[i][left]);
            }
            left++;
        }
    }
    return ans;
    }
}


// Example usage:
const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
const solution = new Solution();
const result = solution.spiralOrder(matrix);
console.log(result); // Output: [1, 2, 3, 6, 9, 8, 7, 4, 5]
// The elements are printed in spiral order.
// The output is the elements of the matrix in spiral order.