
class Solution {

    Func(mid, n, m) {
        let ans = 1;
        for (let i = 1; i <= n; i++) {
            ans = ans * mid;
            if (ans > m) return 2;
        }
        if (ans === m) return 1;
        return 0;
    }

    NthRoot(n, m) {
        let low = 1, high = m;
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
            let midN = this.Func(mid, n, m); // Use 'this' to call the method
            if (midN === 1) {
                return mid;
            } else if (midN === 0) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return -1;
    }
}

const sol = new Solution();
console.log(sol.NthRoot(2, 16)); // Output: 4
console.log(sol.NthRoot(3, 27)); // Output: 3
console.log(sol.NthRoot(4, 81)); // Output: 3
