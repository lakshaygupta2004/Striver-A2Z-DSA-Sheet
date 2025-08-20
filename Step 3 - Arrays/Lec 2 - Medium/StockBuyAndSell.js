class Solution {
    stockBuySell(arr, n) {
     let mini = arr[0];
     let maxProfit = 0;
     for(let i = 1; i < n; i++){
        let cost = arr[i] - mini;
        maxProfit = Math.max(maxProfit, cost);
        mini = Math.min(mini, arr[i]);
     }
     return maxProfit;
    }
}


const sol = new Solution();
console.log(sol.stockBuySell([7,1,5,3,6,4], 6)); // 5
console.log(sol.stockBuySell([7,6,4,3,1], 5)); // 0
console.log(sol.stockBuySell([1,2,3,4,5], 5)); // 4