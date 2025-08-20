class Solution {
    secondLargestElement(nums) {
        let largest = nums[0];
        let slargest = -1;

        for(let i = 1; i < nums.length; i++){
            if(nums[i] > largest){
                slargest = largest;
                largest = nums[i];
            }
            else if(largest > nums[i] && nums[i] > slargest){
                slargest = nums[i];
            }
        }
        return slargest;
    }
}


const sol = new Solution();
console.log(sol.secondLargestElement([1, 2, 3, 4, 5])); // 4