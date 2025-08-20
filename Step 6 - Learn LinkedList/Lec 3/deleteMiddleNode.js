var deleteMiddle = function (head) {
    if (!head || !head.next) {
        return null; // List is empty or has only one node
    }

    let slow = head;
    let fast = head;
    let prev = null;

    // Use slow and fast pointers to find the middle
    while (fast !== null && fast.next !== null) {
        fast = fast.next.next;
        prev = slow;
        slow = slow.next;
    }

    // Delete the middle node
    if (prev !== null) {
        prev.next = slow.next;
    }

    return head;
};

// Example usage
const head = {
    val: 1,
    next: {
        val: 2,
        next: {
            val: 3,
            next: {
                val: 4,
                next: {
                    val: 5,
                    next: null
                }
            }
        }
    }
};
const result = deleteMiddle(head);
console.log(result); // Output: 1 -> 2 -> 4 -> 5
// Explanation: The function deletes the middle node of a linked list.
// It uses the slow and fast pointer technique to find the middle node.
// The 'prev' pointer keeps track of the node before the middle node.
// Finally, it updates the 'next' pointer of the 'prev' node to skip the middle node.
// Note: The function assumes that the input is a valid linked list and does not handle edge cases such as null inputs.
// Note: The function modifies the original linked list and does not create a new one.
// Note: The function returns the head of the modified linked list.