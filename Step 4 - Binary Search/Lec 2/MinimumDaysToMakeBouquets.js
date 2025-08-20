class Solution {
    possible(arr, day, m, k) {
      let n = arr.length; // Size of the array
      let cnt = 0;
      let noOfB = 0;
      // Count the number of bouquets
      for (let i = 0; i < n; i++) {
        if (arr[i] <= day) {
          cnt++;
        } else {
          noOfB += Math.floor(cnt / k);
          cnt = 0;
        }
      }
      noOfB += Math.floor(cnt / k);
      return noOfB >= m;
    }
    roseGarden(n, nums, k, m) {
      let val = m * k;
      if (val > n) return -1; // Impossible case
      // Find maximum and minimum
      let mini = Infinity,
        maxi = -Infinity;
      for (let i = 0; i < n; i++) {
        mini = Math.min(mini, nums[i]);
        maxi = Math.max(maxi, nums[i]);
      }
  
      // Apply binary search
      let low = mini,
        high = maxi;
      while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        if (this.possible(nums, mid, m, k)) {
          high = mid - 1;
        } else {
          low = mid + 1;
        }
      }
      return low;
    }
  }

  
  const sol = new Solution();
  const result = sol.roseGarden(7,[7,7,7,7,13],2,2);
    console.log(result); // Output: 7
    const result2 = sol.roseGarden(7,[1,10,3,10,2],3,2);
    console.log(result2); // Output: 3
    const result3 = sol.roseGarden(7,[1,10,3,10,2],4,2);
    console.log(result3); // Output: -1