var middleNode = function (head) {
    let slow = head;
    let fast = head;

    while (fast !== null && fast.next !== null) {
        slow = slow.next;
        fast = fast.next.next;
    }

    return slow;
};


// Example usage
const head = {
    value: 1,
    next: {
        value: 2,
        next: {
            value: 3,
            next: {
                value: 4,
                next: {
                    value: 5,
                    next: null
                }
            }
        }
    }
};
const middle = middleNode(head);
console.log(middle); // Output: { value: 3, next: { value: 4, next: { value: 5, next: null } } }
// Explanation: The function finds the middle node of a singly linked list.
// It uses two pointers, 'slow' and 'fast', to traverse the list.
// The 'slow' pointer moves one step at a time, while the 'fast' pointer moves two steps.
// When the 'fast' pointer reaches the end of the list, the 'slow' pointer will be at the middle node.
