var setZeroes = function (matrix) {
    const rows = matrix.length;  
    const cols = matrix[0].length;  
    let rowZero = false;  
    let colZero = false;  

    // First pass: Determine if the first row and first column need to be zeroed  
    for (let i = 0; i < rows; i++) {  
        if (matrix[i][0] === 0) colZero = true; // Mark if first column needs to be zeroed  
    }  

    for (let j = 0; j < cols; j++) {  
        if (matrix[0][j] === 0) rowZero = true; // Mark if first row needs to be zeroed  
    }  

    // Second pass: Use the marks to set zeros (starting from cell (1,1))  
    for (let i = 1; i < rows; i++) {  
        for (let j = 1; j < cols; j++) {  
            if (matrix[i][j] === 0) {  
                matrix[i][0] = 0; // Mark the row  
                matrix[0][j] = 0; // Mark the column  
            }  
        }  
    }  

    // Third pass: Set matrix cells to zero as per marks  
    for (let i = 1; i < rows; i++) {  
        for (let j = 1; j < cols; j++) {  
            if (matrix[i][0] === 0 || matrix[0][j] === 0) {  
                matrix[i][j] = 0;  
            }  
        }  
    }  

    // Zero out the first row if needed  
    if (rowZero) {  
        for (let j = 0; j < cols; j++) {  
            matrix[0][j] = 0;  
        }  
    }  

    // Zero out the first column if needed  
    if (colZero) {  
        for (let i = 0; i < rows; i++) {  
            matrix[i][0] = 0;  
        }  
    }  
};

// Example usage:
const matrix1 = [  
    [1, 1, 1],  
    [1, 0, 1],  
    [1, 1, 1]  
];
setZeroes(matrix1);
console.log(matrix1); // Output: [[1, 0, 1], [0, 0, 0], [1, 0, 1]]

const matrix2 = [
    [0, 1, 2, 0],  
    [3, 4, 5, 2],  
    [1, 3, 1, 5]  
];
setZeroes(matrix2);
console.log(matrix2); // Output: [[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]]
