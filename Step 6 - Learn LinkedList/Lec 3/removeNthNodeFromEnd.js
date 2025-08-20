var removeNthFromEnd = function (head, n) {
    const dummy = new ListNode(0);
    dummy.next = head;
    let fast = dummy;
    let slow = dummy;

    // Move fast ahead by n+1 steps to maintain the gap
    for (let i = 0; i <= n; i++) {
        fast = fast.next;
    }

    // Move both pointers until fast reaches the end
    while (fast !== null) {
        fast = fast.next;
        slow = slow.next;
    }

    // Skip the target node
    slow.next = slow.next.next;

    return dummy.next;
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
const n = 2;
const result = removeNthFromEnd(head, n);
console.log(result); // Output: 1 -> 2 -> 3 -> 5
// Explanation: The function removes the nth node from the end of a linked list.
// It uses a dummy node to handle edge cases and two pointers to find the target node.
// Note: The function assumes that the input is a valid linked list and does not handle edge cases such as null inputs.
// Note: The function uses a for loop to move the fast pointer ahead by n+1 steps.
// Note: The function uses a while loop to move both pointers until the fast pointer reaches the end.
// Note: The function modifies the original linked list and does not create a new one.
// Note: The function returns the head of the modified linked list.