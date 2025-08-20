var generate = function (numRows) {
    const triangle = [];

    for (let row = 0; row < numRows; row++) {
        triangle[row] = []; // Create a new row  

        for (let col = 0; col <= row; col++) {
            // First and last element of each row is always 1  
            if (col === 0 || col === row) {
                triangle[row][col] = 1;
            } else {
                // Other elements are the sum of the two above it  
                triangle[row][col] = triangle[row - 1][col - 1] + triangle[row - 1][col];
            }
        }
    }

    return triangle;
};

// Example usage:
const numRows = 5;
const result = generate(numRows);
console.log(result);
// Output:
// [
//   [1],
//   [1, 1],
//   [1, 2, 1],
//   [1, 3, 3, 1],
//   [1, 4, 6, 4, 1]
// ]
// The output is the first 5 rows of Pascal's Triangle.
// Each row represents the coefficients of the binomial expansion (n choose k).
// The first row corresponds to n=0, the second to n=1, and so on.
// The triangle is built iteratively, where each element is the sum of the two elements above it in the previous row.
// The time complexity is O(n^2) where n is the number of rows, and the space complexity is O(n^2) for storing the triangle.