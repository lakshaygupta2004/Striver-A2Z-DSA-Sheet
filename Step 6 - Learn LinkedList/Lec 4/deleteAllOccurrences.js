/*Definition of doubly linked list:
class ListNode {
    constructor(val = 0, next = null, prev = null) {
        this.val = val;
        this.next = next;
        this.prev = prev;
    }
}
*/

class Solution {
    deleteAllOccurrences(head, target) {
 let current = head;
  while (current !== null) {
    if (current.val === target) {
      // If current node is head
      if (current.prev !== null) {
        current.prev.next = current.next;
      } else {
        head = current.next; // update head if needed
      }
      if (current.next !== null) {
        current.next.prev = current.prev;
      }
    }
    current = current.next;
  }
  return head;
    }
}



// Example usage
const head = {
    val: 1,
    next: {
        val: 2,
        next: {
            val: 3,
            next: {
                val: 2,
                next: {
                    val: 4,
                    next: null
                }
            }
        }
    },
    prev: null
};
const target = 2;
const solution = new Solution();
const result = solution.deleteAllOccurrences(head, target);
console.log(result); // Output: 1 -> 3 -> 4
// Explanation: The function deletes all occurrences of a target value from a doubly linked list.
// Note: The function assumes that the input linked list is non-empty and contains nodes with the target value.
// Note: The function modifies the original linked list and does not create new ones.
// Note: The function returns the head of the modified linked list.
// Note: The function handles the case where the target value is at the head or tail of the list.
