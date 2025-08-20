var merge = function (intervals) {
    // Sort intervals by the starting time  
    intervals.sort((a, b) => a[0] - b[0]);

    const merged = [];

    for (const interval of intervals) {
        // If merged is empty or there's no overlap, push the interval  
        if (merged.length === 0 || merged[merged.length - 1][1] < interval[0]) {
            merged.push(interval);
        } else {
            // There is an overlap, merge the intervals  
            merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], interval[1]);
        }
    }

    return merged;
};

// Example usage:
const intervals = [[1, 3], [2, 6], [8, 10], [15, 18]];
const mergedIntervals = merge(intervals);
console.log(mergedIntervals); // Output: [[1, 6], [8, 10], [15, 18]]
// Explanation: The intervals [1, 3] and [2, 6] overlap, so they are merged into [1, 6].
// The intervals [8, 10] and [15, 18] do not overlap with any other intervals, so they remain unchanged.
// The final merged intervals are [[1, 6], [8, 10], [15, 18]].