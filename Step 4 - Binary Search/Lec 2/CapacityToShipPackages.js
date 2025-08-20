function findDays(weights, cap) {
    let days = 1; // First day.
    let load = 0;
    let n = weights.length; // size of array.
    for (let i = 0; i < n; i++) {
        if (load + weights[i] > cap) {
            days += 1; // move to next day.
            load = weights[i]; // load the weight.
        } else {
            // load the weight on the same day.
            load += weights[i];
        }
    }
    return days;
}
var shipWithinDays = function(weights, days) {
    // Find the maximum and the summation:
    let low = Math.max(...weights);
    let high = weights.reduce((sum, weight) => sum + weight, 0);
    while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        let numberOfDays = findDays(weights, mid);
        if (numberOfDays <= days) {
            // eliminate right half.
            high = mid - 1;
        } else {
            // eliminate left half.
            low = mid + 1;
        }
    }
    return low;
};


// Example usage:
const weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const days = 5;
const result = shipWithinDays(weights, days);
console.log(result); // Output: 15 (the minimum capacity to ship within 5 days)
// Example usage with different weights and days:
const weights2 = [3, 2, 2, 4, 1, 4];
const days2 = 3;
const result2 = shipWithinDays(weights2, days2);
console.log(result2); // Output: 6 (the minimum capacity to ship within 3 days)