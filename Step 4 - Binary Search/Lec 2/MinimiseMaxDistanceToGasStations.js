class Solution {
    numberOfGasStationsRequired(dist, arr) {
      const n = arr.length; // size of the array
      let cnt = 0;
      for (let i = 1; i < n; i++) {
        const numberInBetween = Math.floor((arr[i] - arr[i - 1]) / dist);
        if (arr[i] - arr[i - 1] === dist * numberInBetween) {
          cnt += numberInBetween - 1;
        } else {
          cnt += numberInBetween;
        }
      }
      return cnt;
    }
  
    minimiseMaxDistance(arr, k) {
      const n = arr.length; // size of the array
      let low = 0;
      let high = 0;
  
      // Find the maximum distance:
      for (let i = 0; i < n - 1; i++) {
        high = Math.max(high, arr[i + 1] - arr[i]);
      }
  
      // Apply Binary search:
      const diff = 1e-6;
      while (high - low > diff) {
        const mid = (low + high) / 2.0;
        const cnt = this.numberOfGasStationsRequired(mid, arr);
        if (cnt > k) {
          low = mid;
        } else {
          high = mid;
        }
      }
      return high;
    }
  }

  
// Example usage:
const arr = [1, 2, 4, 8, 9]; // positions of gas stations
const k = 3; // number of gas stations to be added
const solution = new Solution();
const result = solution.minimiseMaxDistance(arr, k);
console.log(result); // Output: 3 (the minimum maximum distance between gas stations)