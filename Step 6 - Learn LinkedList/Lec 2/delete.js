class ListNode {
    constructor(val = 0, next = null, prev = null) {
        this.val = val;
        this.next = next;
        this.prev = prev;
    }
}

class Solution {
    deleteHead(head) {
         if (!head) {
      return null; // If list is empty, nothing to delete
    }
    const newHead = head.next;
    if (newHead) {
      newHead.prev = null; // Remove reference to old head
    }
    return newHead; // Return the new head of the list
    }
}

// Example usage
const head = new ListNode(1, new ListNode(2, new ListNode(3)));
const solution = new Solution();
const newHead = solution.deleteHead(head);
console.log(newHead); // Output: ListNode { val: 2, next: ListNode { val: 3, next: null, prev: [Circular] }, prev: null }
// Explanation: The function deletes the head of a doubly linked list.
// It updates the head pointer to point to the next node and removes the reference to the old head.
// Note: The function assumes that the input is a valid linked list and does not handle edge cases such as circular linked lists or null inputs.
// Note: The function uses a class to define the structure of a doubly linked list node.
// Note: The function uses a constructor to initialize the value, next, and previous pointers of the node.
// Note: The function uses a method to delete the head of the linked list and return the new head.