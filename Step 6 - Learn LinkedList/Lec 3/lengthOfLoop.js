class Solution {
    findLengthOfLoop(head) {
         let slow = head;
  let fast = head;

  // Detect if a loop exists
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      // Loop detected, now find its length
      let count = 1;
      let current = slow.next;
      while (current !== slow) {
        current = current.next;
        count++;
      }
      return count;
    }
  }

  // No loop found
  return 0;
    }
}



// Example usage
const head = {
    value: 1,
    next: {
        value: 2,
        next: {
            value: 3,
            next: null
        }
    }
};
const solution = new Solution();
const length = solution.findLengthOfLoop(head);
console.log(length); // Output: 0
// Explanation: The function finds the length of a loop in a linked list.
// If there is no loop, it returns 0.
// If there is a loop, it returns the length of the loop.
// Note: The function uses two pointers, 'slow' and 'fast', to traverse the list.
// If a loop is detected, it counts the number of nodes in the loop.
// Note: The function assumes that the input is a valid linked list and does not handle edge cases such as null inputs.
// Note: The function uses a while loop to traverse the linked list, checking for loops.
// Note: The function uses a variable 'count' to count the number of nodes in the loop.