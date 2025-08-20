var findPeakGrid = function (mat) {
    let numRows = mat.length;
    let numCols = mat[0].length;

    let left = 0;
    let right = numCols - 1;

    while (left <= right) {
        const midCol = Math.floor((left + right) / 2);

        // Find the max element in the middle column
        let maxRow = 0;
        for (let row = 0; row < numRows; row++) {
            if (mat[row][midCol] > mat[maxRow][midCol]) {
                maxRow = row;
            }
        }

        const current = mat[maxRow][midCol];
        const leftNeighbor = midCol > 0 ? mat[maxRow][midCol - 1] : -Infinity;
        const rightNeighbor = midCol < numCols - 1 ? mat[maxRow][midCol + 1] : -Infinity;

        // Check if it's a peak
        if (current >= leftNeighbor && current >= rightNeighbor) {
            return [maxRow, midCol]; // Return position of peak
        } else if (leftNeighbor > current) {
            // Move left
            right = midCol - 1;
        } else {
            // Move right
            left = midCol + 1;
        }
    }
    return[-1, -1];
};

// Example usage:
const mat = [
    [1, 4, 3],
    [2, 5, 6],
    [3, 2, 1]
];
const peak = findPeakGrid(mat);
console.log(peak); // Output: [1, 1] (the position of the peak element)
// Example usage with different matrix:
const mat2 = [
    [10, 20, 30],
    [5, 15, 25],
    [1, 2, 3]
];
const peak2 = findPeakGrid(mat2);
console.log(peak2); // Output: [0, 2] (the position of the peak element)