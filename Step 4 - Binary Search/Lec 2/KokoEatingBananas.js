class Solution {
    findMax(v) {
      let maxi = -Infinity;
      let n = v.length;
      // Find the maximum
      for (let i = 0; i < n; i++) {
        maxi = Math.max(maxi, v[i]);
      }
      return maxi;
    }
  
    calculateTotalHours(v, hourly) {
      let totalH = 0;
      let n = v.length;
      // Find total hours
      for (let i = 0; i < n; i++) {
        totalH += Math.ceil(v[i] / hourly);
      }
      return totalH;
    }
  
    minimumRateToEatBananas(v, h) {
      let low = 1;
      let high = this.findMax(v);
  
      // Apply binary search
      while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        let totalH = this.calculateTotalHours(v, mid);
        if (totalH <= h) {
          high = mid - 1;
        } else {
          low = mid + 1;
        }
      }
      return low;
    }
  }

  

const sol = new Solution();
console.log(sol.minimumRateToEatBananas([3, 6, 7, 11], 8)); // Output: 4
console.log(sol.minimumRateToEatBananas([30, 11, 23, 4, 20], 5)); // Output: 30
console.log(sol.minimumRateToEatBananas([30, 11, 23, 4, 20], 6)); // Output: 23


