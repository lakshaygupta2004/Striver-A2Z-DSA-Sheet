var sortList = function (head) {
    if (!head || !head.next) return head;

    // Find middle
    let slow = head, fast = head.next;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    const mid = slow.next;
    slow.next = null;

    // Sort halves
    const left = sortList(head);
    const right = sortList(mid);

    // Merge
    const dummy = { next: null };
    let current = dummy;
    let l = left, r = right;
    while (l && r) {
        if (l.val <= r.val) {
            current.next = l;
            l = l.next;
        } else {
            current.next = r;
            r = r.next;
        }
        current = current.next;
    }
    current.next = l || r;
    return dummy.next;
}


// Example usage
const head = {
    val: 4,
    next: {
        val: 2,
        next: {
            val: 1,
            next: {
                val: 3,
                next: null
            }
        }
    }
};
const result = sortList(head);
console.log(result); // Output: 1 -> 2 -> 3 -> 4
// Explanation: The function sorts a linked list using merge sort.
// It finds the middle of the list, splits it into two halves, sorts each half recursively,
// and then merges the sorted halves.
// Note: The function assumes that the input is a valid linked list and does not handle edge cases such as null inputs.
// Note: The function uses a dummy node to simplify the merging process.
// Note: The function modifies the original linked list and does not create a new one.
// Note: The function returns the head of the sorted linked list.