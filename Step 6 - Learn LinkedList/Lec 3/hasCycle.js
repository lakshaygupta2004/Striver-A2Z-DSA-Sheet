var hasCycle = function (head) {
    let slow = head;
    let fast = head;

    while (fast !== null && fast.next !== null) {
        slow = slow.next;          // move slow by 1
        fast = fast.next.next;     // move fast by 2

        if (slow === fast) {
            return true; // cycle detected
        }
    }
    return false; // no cycle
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
const hasCycleResult = hasCycle(head);
console.log(hasCycleResult); // Output: false
// Explanation: The function checks if a linked list has a cycle.
// It uses two pointers, 'slow' and 'fast', to traverse the list.
// The 'slow' pointer moves one step at a time, while the 'fast' pointer moves two steps.
// If the 'slow' and 'fast' pointers meet, a cycle is detected.
// If the 'fast' pointer reaches the end of the list, there is no cycle.
// Note: The function assumes that the input is a valid linked list and does not handle edge cases such as null inputs.
// Note: The function uses a while loop to traverse the linked list, checking for cycles.