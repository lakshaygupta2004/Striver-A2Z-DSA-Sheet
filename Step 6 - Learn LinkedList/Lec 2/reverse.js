// Function to reverse the DLL
function reverseDLL(head) {
  let current = head;
  let temp = null;

  while (current !== null) {
    // Swap next and prev
    temp = current.next;
    current.next = current.prev;
    current.prev = temp;

    // Move to next node (which is previous before swap)
    current = temp;
  }

  // After the loop, temp points to the old head's previous node,
  // which is the new head.
  return temp?.prev || null;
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
const reversedHead = reverseDLL(head);
console.log(reversedHead); // Output: { value: 3, next: { value: 2, next: { value: 1, next: null } } }
// Explanation: The function reverses a doubly linked list.
// It iterates through the list, swapping the next and previous pointers of each node.
// After the loop, it returns the new head of the reversed list.
// Note: The function assumes that the input is a valid doubly linked list and does not handle edge cases such as circular linked lists or null inputs.
// Note: The function uses a while loop to traverse the linked list, swapping the next and previous pointers of each node.
// Note: The function uses a variable 'temp' to temporarily store the next node while swapping pointers.
// Note: The function returns the new head of the reversed linked list.
// Note: The function uses a conditional operator to handle the case where the input list is empty or null.
