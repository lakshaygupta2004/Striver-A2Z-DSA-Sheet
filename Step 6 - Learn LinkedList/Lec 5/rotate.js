/*Definition of singly linked list:
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}
*/

class Solution {
    rotateRight(head, k) {
         if (!head || k === 0) return head;

  // First, find the length of the list
  let length = 1;
  let tail = head;
  while (tail.next) {
    tail = tail.next;
    length++;
  }

  // Make the list circular
  tail.next = head;

  // Calculate the effective rotation
  k = k % length;
  let stepsToNewHead = length - k;

  // Find the new tail: node before the new head
  let newTail = tail;
  for (let i = 0; i < stepsToNewHead; i++) {
    newTail = newTail.next;
  }

  // Set the new head and break the circle
  const newHead = newTail.next;
  newTail.next = null;

  return newHead;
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
const result = solution.rotateRight(head, k);
console.log(result); // Output: 4 -> 5 -> 1 -> 2 -> 3
// Explanation: The function rotates the linked list to the right by k places.
// Note: The function assumes that the input linked list is non-empty and contains nodes.

// Note: The function modifies the original linked list and does not create new ones.
// Note: The function returns the head of the modified linked list.
// Note: The function handles the case where k is greater than the length of the list by using modulo operation.
// Note: The function maintains the order of the remaining nodes in the list after rotation.