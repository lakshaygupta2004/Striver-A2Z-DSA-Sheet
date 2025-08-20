var detectCycle = function (head) {
    let slow = head, fast = head;
    // Detect cycle
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) {
            // Find start of cycle
            let start = head;
            while (start !== slow) {
                start = start.next;
                slow = slow.next;
            }
            return start; // return the start node of the cycle
        }
    }
    return null; // no cycle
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
const cycleStart = detectCycle(head);
console.log(cycleStart); // Output: null
// Explanation: The function detects if a linked list has a cycle and returns the starting node of the cycle.
// If there is no cycle, it returns null.
// Note: The function uses two pointers, 'slow' and 'fast', to traverse the list.
// If a cycle is detected, it finds the starting node of the cycle by moving another pointer from the head.
// Note: The function assumes that the input is a valid linked list and does not handle edge cases such as null inputs.
// Note: The function uses a while loop to traverse the linked list, checking for cycles.
// Note: The function uses a variable 'start' to find the starting node of the cycle.
// Note: The function returns the starting node of the cycle or null if there is no cycle.