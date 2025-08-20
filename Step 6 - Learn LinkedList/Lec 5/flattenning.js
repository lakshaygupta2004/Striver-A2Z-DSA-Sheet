/*Definiton of singly Linked List
class ListNode {
    constructor(val = 0, next = null, child = null) {
        this.val = val;
        this.next = next;
        this.child = child;
    }
}
}
*/
class Solution {
  // Flatten the multilevel linked list
  flatten(head) {
    if (head === null) return head;

    let current = head;

    while (current !== null) {
      if (current.child) {
        // Merge the child list into current list
        const childHead = current.child;
        current.child = null; // Reset child pointer

        // Find the tail of the child list
        let tail = childHead;
        while (tail.next !== null) {
          tail = tail.next;
        }

        // Connect tail of child list to current.next
        tail.next = current.next;
        // Connect current to the head of the child list
        current.next = childHead;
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
      next: null,
      child: {
        val: 4,
        next: {
          val: 5,
          next: null
        }
      }
    }
  },
  child: null
};
const solution = new Solution();
const result = solution.flatten(head);
console.log(result); // Output: 1 -> 2 -> 3 -> 4 -> 5
// Explanation: The function flattens a multilevel linked list by merging child lists into the main list.
// Note: The function assumes that the input linked list is non-empty and contains nodes with child pointers.
// Note: The function modifies the original linked list and does not create new ones.
// Note: The function returns the head of the modified linked list.
// Note: The function handles the case where nodes have both next and child pointers.
// Note: The function maintains the order of nodes in the main list and merges child lists at the appropriate positions.
// Note: The function ensures that all child nodes are included in the final flattened list.