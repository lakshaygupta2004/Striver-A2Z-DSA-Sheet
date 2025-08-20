var reverseList = function (head) {
    let prev = null;
    let current = head;

    while (current !== null) {
        let nextNode = current.next;  // Store next node
        current.next = prev;          // Reverse the link
        prev = current;               // Move prev to current
        current = nextNode;           // Move to next node in original list
    }

    return prev;  // Prev will be the new head
};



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
const reversedHead = reverseList(head);
console.log(reversedHead); // Output: { value: 3, next: { value: 2, next: { value: 1, next: null } } }
// Explanation: The function reverses a singly linked list.
// It iterates through the list, reversing the next pointers of each node.
// After the loop, it returns the new head of the reversed list.
// Note: The function assumes that the input is a valid singly linked list and does not handle edge cases such as circular linked lists or null inputs.
// Note: The function uses a while loop to traverse the linked list, reversing the next pointers of each node.
// Note: The function uses a variable 'nextNode' to temporarily store the next node while reversing pointers.
// Note: The function returns the new head of the reversed linked list.