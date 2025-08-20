function getLinkedListLength(head) {
  let count = 0;
  let current = head;

  while (current !== null) {
    count++;
    current = current.next;
  }

  return count;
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
const length = getLinkedListLength(head);
console.log(length); // Output: 3
// Explanation: The length of the linked list is 3 because it contains three nodes with values 1, 2, and 3. 
// The function traverses the linked list, counting each node until it reaches the end (null).
// Note: The function assumes that the input is a valid linked list and does not handle edge cases such as circular linked lists or null inputs.
// Note: The function uses a while loop to traverse the linked list, incrementing the count for each node encountered.
// Note: The function uses a variable 'current' to keep track of the current node being processed.
// Note: The function returns the total count of nodes in the linked list, which is the length of the linked list.