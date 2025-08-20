function searchElement(head, target) {
  let current = head;
  
  while (current !== null) {
    if (current.value === target) {
      return true; // Element found
    }
    current = current.next;
  }
  return false; // Element not found
}


// example usage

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
const target = 2;
const found = searchElement(head, target);
console.log(found); // Output: true
// Explanation: The function searches for the target value in the linked list.
// It traverses the list, checking each node's value against the target.
// If the target value is found, it returns true; otherwise, it returns false.
// Note: The function assumes that the input is a valid linked list and does not handle edge cases such as circular linked lists or null inputs.
// Note: The function uses a while loop to traverse the linked list, checking each node's value against the target.
// Note: The function uses a variable 'current' to keep track of the current node being processed.
// Note: The function returns true if the target value is found in the linked list, and false otherwise.