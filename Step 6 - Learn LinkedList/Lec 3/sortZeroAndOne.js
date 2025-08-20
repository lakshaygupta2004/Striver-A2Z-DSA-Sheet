class Solution {
    sortList(head) {
        if (!head || !head.next) return head;

  let zeroCount = 0, oneCount = 0, twoCount = 0;
  let current = head;

  // Count the number of 0s, 1s, and 2s
  while (current) {
    if (current.val === 0) zeroCount++;
    else if (current.val === 1) oneCount++;
    else if (current.val === 2) twoCount++;
    current = current.next;
  }

  // Update the list with sorted values
  current = head;

  while (current) {
    if (zeroCount > 0) {
      current.val = 0;
      zeroCount--;
    } else if (oneCount > 0) {
      current.val = 1;
      oneCount--;
    } else {
      current.val = 2;
      twoCount--;
    }
    current = current.next;
  }

  return head;
    }
}


// Example usage
const head = {
    val: 2,
    next: {
        val: 0,
        next: {
            val: 1,
            next: {
                val: 2,
                next: null
            }
        }
    }
};
const solution = new Solution();
const result = solution.sortList(head);
console.log(result); // Output: 0 -> 1 -> 2 -> 2
// Explanation: The function sorts a linked list containing only 0s, 1s, and 2s.
// It counts the occurrences of each value and then updates the list in sorted order.
// Note: The function assumes that the input is a valid linked list and does not handle edge cases such as null inputs.
// Note: The function modifies the original linked list and does not create a new one.
// Note: The function returns the head of the sorted linked list.