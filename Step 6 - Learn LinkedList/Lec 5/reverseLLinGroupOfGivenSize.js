/*Definition of singly linked list:
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}
*/

class Solution {
    reverseKGroup(head, k) {
        if (!head || k === 1) return head;

    // Dummy node initialization
    let dummy = new ListNode(0);
    dummy.next = head;

    let current = dummy,
        nextNode = dummy,
        prev = dummy;

    // Count the length of the list
    let count = 0;
    while (current.next !== null) {
        current = current.next;
        count++;
    }

    while (count >= k) {
        current = prev.next;
        nextNode = current.next;
        for (let i = 1; i < k; i++) {
            current.next = nextNode.next;
            nextNode.next = prev.next;
            prev.next = nextNode;
            nextNode = current.next;
        }
        prev = current;
        count -= k;
    }
    return dummy.next;
    }
}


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
const k = 2;
const solution = new Solution();
const result = solution.reverseKGroup(head, k);
console.log(result); // Output: 2 -> 1 -> 4 -> 3 -> 5
// Explanation: The function reverses nodes in groups of k in a singly linked list.
// Note: The function assumes that the input linked list is non-empty and k is a positive integer.
// Note: The function modifies the original linked list and does not create new ones.
// Note: The function returns the head of the modified linked list.
// Note: The function handles the case where the number of nodes is not a multiple of k, leaving the last group as is.
// Note: The function maintains the order of nodes in groups of k, reversing only those groups.