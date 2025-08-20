/*Definition of singly linked list:
class ListNode {
    constructor(val = 0, next = null, random = null) {
        this.val = val;
        this.next = next;
        this.random = random;
    }
}
*/

class Solution {
  copyRandomList(head) {
    if (!head) return null;

    // Step 1: Interleave new nodes after each original node
    let current = head;
    while (current) {
      const newNode = new ListNode(current.val);
      newNode.next = current.next;
      current.next = newNode;
      current = newNode.next;
    }

    // Step 2: Assign random pointers for new nodes
    current = head;
    while (current) {
      if (current.random) {
        current.next.random = current.random.next;
      }
      current = current.next.next;
    }

    // Step 3: Separate the original list and the copied list
    const pseudoHead = new ListNode(0);
    let copyCurrent = pseudoHead;
    current = head;

    while (current) {
      const copyNode = current.next;
      
      // Append to new list
      copyCurrent.next = copyNode;
      copyCurrent = copyNode;

      // Restore original list's next pointer
      current.next = copyNode.next;
      current = current.next;
    }

    return pseudoHead.next;
  }
}


// Example usage
const head = {
  val: 1,
  next: {
    val: 2,
    next: {
      val: 3,
      next: null
    }
  },
  random: null
};
const node2 = head.next;
const node3 = head.next.next;

head.random = node3; // 1's random points to 3
node2.random = head; // 2's random points to 1
node3.random = node2; // 3's random points to 2
const solution = new Solution();
const result = solution.copyRandomList(head);
console.log(result); // Output: 1 -> 2 -> 3 with correct random pointers
// Explanation: The function creates a deep copy of a linked list with random pointers. 


// Note: The function assumes that the input linked list is non-empty and contains nodes with random pointers.
// Note: The function modifies the original linked list to interleave new nodes and then separates them.
// Note: The function returns the head of the copied linked list.
// Note: The function handles the case where nodes have random pointers pointing to themselves or null.
// Note: The function maintains the order of the nodes in the copied list and preserves the random pointers.
// Note: The function uses O(n) time complexity and O(1) space complexity (excluding the output list).