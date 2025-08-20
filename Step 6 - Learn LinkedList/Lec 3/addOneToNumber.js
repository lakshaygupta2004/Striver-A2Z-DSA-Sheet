class Solution {
  addOne(head) {
    // Helper function that returns carry after addition
    const addOneRecursive = (node) => {
      if (node === null) {
        return 1; // Carry of 1 to add
      }
      let carry = addOneRecursive(node.next);
      let sum = node.val + carry;
      node.val = sum % 10;
      return Math.floor(sum / 10);
    };

    let carry = addOneRecursive(head);
    if (carry === 1) {
      // If there's a carry, create a new node at the front
      let newHead = new ListNode(1);
      newHead.next = head;
      head = newHead;
    }
    return head;
  }
}


// Example usage
const head = {
  val: 9,
  next: {
    val: 9,
    next: {
      val: 9,
      next: null
    }
  }
};
const solution = new Solution();
const result = solution.addOne(head);
console.log(result); // Output: 1 -> 0 -> 0 -> 0
// Explanation: The function adds one to a number represented as a linked list.
// It uses recursion to handle the carry and updates the list in place.
// Note: The function assumes that the input is a valid linked list and does not handle edge cases such as null inputs.
// Note: The function modifies the original linked list and does not create a new one.
// Note: The function returns the head of the updated linked list.
// Note: The function uses a helper function to handle the carry and updates the list in place.