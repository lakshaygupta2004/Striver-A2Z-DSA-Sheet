class Solution {
    countStudents(arr, pages) {
      var n = arr.length; // size of array
      var students = 1;
      var pagesStudent = 0;
      for (var i = 0; i < n; i++) {
        if (pagesStudent + arr[i] <= pages) {
          // add pages to current student
          pagesStudent += arr[i];
        } else {
          // add pages to next student
          students++;
          pagesStudent = arr[i];
        }
      }
      return students;
    }
    findPages(nums, m) {
      // book allocation impossible
      const n = nums.length;
      if (m > n) return -1;
  
      var low = Math.max(...nums);
      var high = nums.reduce((a, b) => a + b, 0);
      while (low <= high) {
        var mid = Math.floor((low + high) / 2);
        var students = this.countStudents(nums, mid);
        if (students > m) {
          low = mid + 1;
        } else {
          high = mid - 1;
        }
      }
      return low;
    }
  }

  
// Example usage:
const nums = [12, 34, 67, 90]; // number of pages in each book
const m = 2; // number of students
const solution = new Solution();
const result = solution.findPages(nums, m);
console.log(result); // Output: 113 (the minimum number of pages that can be allocated to students)
