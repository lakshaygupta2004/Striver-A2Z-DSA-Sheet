var oddEvenList = function (head) {
    if (!head || !head.next) return head;

    let odd = head;
    let even = head.next;
    let evenHead = even;

    while (even && even.next) {
        odd.next = even.next;
        odd = odd.next;

        even.next = odd.next;
        even = even.next;
    }

    odd.next = evenHead;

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
const result = oddEvenList(head);
console.log(result); // Output: 1 -> 3 -> 5 -> 2 -> 4
// Explanation: The function rearranges a linked list so that all odd-indexed nodes come before even-indexed nodes.
// It uses two pointers, 'odd' and 'even', to traverse the list.
// The 'odd' pointer moves through the odd-indexed nodes, while the 'even' pointer moves through the even-indexed nodes.
// Finally, it connects the end of the odd-indexed list to the head of the even-indexed list.
// Note: The function assumes that the input is a valid linked list and does not handle edge cases such as null inputs.
// Note: The function uses a while loop to traverse the linked list, checking for odd and even nodes.
// Note: The function uses a variable 'evenHead' to keep track of the head of the even-indexed list.
// Note: The function returns the head of the rearranged linked list.
// Note: The function modifies the original linked list and does not create a new one.