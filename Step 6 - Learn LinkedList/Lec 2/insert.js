class ListNode {
    constructor(val = 0, next = null, prev = null) {
        this.val = val;
        this.next = next;
        this.prev = prev;
    }
}

class Solution {
  insertBeforeHead(head, X) {
    const newNode = new ListNode(X);
    if (!head) {
      return newNode; // If list is empty, just return new node as head
    }

    newNode.next = head;
    head.prev = newNode;
    return newNode; // New node becomes the new head
  }
}

// Example usage
const head = new ListNode(1, new ListNode(2, new ListNode(3)));
const X = 0;
const solution = new Solution();
const newHead = solution.insertBeforeHead(head, X);
console.log(newHead); // Output: ListNode { val: 0, next: ListNode { val: 1, next: [ListNode], prev: [Circular] }, prev: null }
// Explanation: The function inserts a new node with value X before the head of the linked list.
// It creates a new node, sets its next pointer to the current head, and updates the previous pointer of the current head to point to the new node.
// The new node becomes the new head of the list.
// Note: The function assumes that the input is a valid linked list and does not handle edge cases such as circular linked lists or null inputs.
// Note: The function uses a class to define the structure of a doubly linked list node.
// Note: The function uses a constructor to initialize the value, next, and previous pointers of the node.

