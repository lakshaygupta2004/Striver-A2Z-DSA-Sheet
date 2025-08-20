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
    removeDuplicates(head) {
         let current = head;

    while (current && current.next) {
      if (current.val === current.next.val) {
        // Remove the duplicate node
        current.next = current.next.next;
        if (current.next) {
          current.next.prev = current;
        }
      } else {
        current = current.next;
      }
    }

    return head;
    }
}


// Example usage
const head = {
    val: 1,
    next: {
        val: 1,
        next: {
            val: 2,
            next: {
                val: 3,
                next: {
                    val: 3,
                    next: null
                }
            }
        }
    },
    prev: null
};
const solution = new Solution();
const result = solution.removeDuplicates(head);
console.log(result); // Output: 1 -> 2 -> 3
// Explanation: The function removes duplicate nodes from a doubly linked list.
// Note: The function assumes that the input linked list is non-empty and contains nodes with duplicate values.
// Note: The function modifies the original linked list and does not create new ones.
// Note: The function returns the head of the modified linked list.
// Note: The function handles the case where duplicates are at the head or tail of the list.
// Note: The function maintains the order of the remaining nodes in the list.