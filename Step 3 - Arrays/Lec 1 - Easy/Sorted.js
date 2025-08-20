class Solution {
    arraySortedOrNot(arr, n) {
        for(let i = 1; i < n; i++){
            if(arr[i] >= arr[i - 1]){

            }
            else {
                return false;
            }
        }
        return true;
    }
}

const sol = new Solution();
console.log(sol.arraySortedOrNot([1, 2, 3, 4, 5], 5)); // true
console.log(sol.arraySortedOrNot([1, 2, 3, 4, 5], 4)); // false